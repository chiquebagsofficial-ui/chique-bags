import Link from "next/link";
import Invoice from "@/components/store/Invoice";
import { PrintButton } from "@/components/store/AccountForms";
import { PageHead } from "@/components/admin/ui";
import { prisma } from "@/lib/db";
import { ensureInvoiceNumber } from "@/lib/gst";
import { getSettings } from "@/lib/settings";
import { formatINR } from "@/lib/utils";

export const metadata = { title: "Monthly bills" };
export const dynamic = "force-dynamic";

/** "Confirmed" orders: paid and accepted, so not still waiting for payment and not cancelled. */
const CONFIRMED = ["CONFIRMED", "PROCESSING", "SHIPPED", "DELIVERED"] as const;

const istMonth = () => new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" }).slice(0, 7);

export default async function MonthlyBills({ searchParams }: { searchParams: Promise<{ month?: string }> }) {
  const { month: m } = await searchParams;
  const month = m && /^\d{4}-(0[1-9]|1[0-2])$/.test(m) ? m : istMonth();
  const [y, mo] = month.split("-").map(Number);
  // The month in Indian time: from midnight on the 1st to midnight on the 1st of the next month.
  const start = new Date(`${month}-01T00:00:00+05:30`);
  const next = mo === 12 ? `${y + 1}-01` : `${y}-${String(mo + 1).padStart(2, "0")}`;
  const end = new Date(`${next}-01T00:00:00+05:30`);
  const inMonth = { gte: start, lt: end };
  const label = start.toLocaleDateString("en-IN", { month: "long", year: "numeric", timeZone: "Asia/Kolkata" });

  // An order belongs to the month of its invoice date (the day it was paid).
  const orders = await prisma.order.findMany({
    where: {
      status: { in: [...CONFIRMED] },
      OR: [{ invoiceDate: inMonth }, { invoiceDate: null, paidAt: inMonth }, { invoiceDate: null, paidAt: null, createdAt: inMonth }],
    },
    orderBy: [{ paidAt: "asc" }, { createdAt: "asc" }],
    include: { items: true },
  });

  const settings = await getSettings();
  // Numbers are given in date order, the same way opening a single invoice does. An order that is not paid has no invoice.
  const bills: { order: (typeof orders)[number]; invoiceNumber: string; invoiceDate: Date }[] = [];
  for (const order of orders) {
    const inv = await ensureInvoiceNumber(order.id);
    if (inv) bills.push({ order, ...inv });
  }
  const skipped = orders.length - bills.length;
  const total = bills.reduce((n, b) => n + b.order.total, 0);

  return (
    <>
      <div className="no-print">
        <Link href="/admin/orders" className="text-sm font-medium text-muted hover:text-rose">← Orders</Link>
        <PageHead title={`Bills for ${label}`} subtitle={`${bills.length} invoice${bills.length === 1 ? "" : "s"} · ${formatINR(total)} billed`} />
        <form className="card mb-6 flex flex-wrap items-end gap-3 p-4">
          <div><label className="label" htmlFor="bm">Month</label><input id="bm" name="month" type="month" required defaultValue={month} className="input !w-auto" /></div>
          <button className="btn btn-line btn-sm">Show</button>
          {bills.length > 0 && <PrintButton />}
        </form>
        <p className="mb-6 text-sm text-muted">
          Confirmed orders only: cancelled orders and online orders that were never paid are left out. Press “Print / save as PDF” and choose “Save as PDF” to download them as one file, one invoice per page.
          {skipped > 0 && <> {skipped} confirmed order{skipped === 1 ? " has" : "s have"} no payment recorded and no invoice, so {skipped === 1 ? "it is" : "they are"} left out.</>}
        </p>
        {bills.length === 0 && <p className="card p-10 text-center text-sm text-muted">No confirmed orders in {label}.</p>}
      </div>

      {bills.map((b, i) => (
        <div key={b.order.id} className={i < bills.length - 1 ? "print:break-after-page" : ""}>
          <Invoice order={b.order} settings={settings} invoiceNumber={b.invoiceNumber} invoiceDate={b.invoiceDate} showPrint={false} />
          {i < bills.length - 1 && <hr className="no-print my-10 border-line" />}
        </div>
      ))}
    </>
  );
}
