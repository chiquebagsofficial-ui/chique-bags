import Link from "next/link";
import BillsPicker from "@/components/admin/BillsPicker";
import Invoice from "@/components/store/Invoice";
import { PrintButton } from "@/components/store/AccountForms";
import { PageHead } from "@/components/admin/ui";
import { prisma } from "@/lib/db";
import { ensureInvoiceNumber } from "@/lib/gst";
import { getSettings } from "@/lib/settings";
import { formatDate, formatINR } from "@/lib/utils";

export const metadata = { title: "Bills" };
export const dynamic = "force-dynamic";

/** Orders that count as confirmed: accepted and on their way through packing, shipping and delivery. Cancelled and still-pending ones are not. */
const CONFIRMED = ["CONFIRMED", "PROCESSING", "SHIPPED", "DELIVERED"] as const;
/** Only orders that were actually paid get a bill. */
const PAID = ["PAID", "PARTIALLY_REFUNDED", "REFUNDED"] as const;
const MAX_DAYS = 366;
const DAY = 24 * 60 * 60 * 1000;

const todayIst = () => new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
const isDay = (v?: string): v is string => Boolean(v && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(new Date(`${v}T00:00:00+05:30`).getTime()));
const isMonth = (v?: string): v is string => Boolean(v && /^\d{4}-(0[1-9]|1[0-2])$/.test(v));

export default async function Bills({ searchParams }: { searchParams: Promise<{ month?: string; from?: string; to?: string }> }) {
  const sp = await searchParams;

  // Either a whole month, or a from and to date (both days included). Times are Indian time.
  let start: Date, end: Date, label: string, month: string | undefined, from: string | undefined, to: string | undefined, problem: string | null = null;
  if (isDay(sp.from) && isDay(sp.to)) {
    from = sp.from;
    to = sp.to;
    start = new Date(`${from}T00:00:00+05:30`);
    end = new Date(new Date(`${to}T00:00:00+05:30`).getTime() + DAY);
    if (end <= start) problem = "The “to” date is before the “from” date.";
    else if ((end.getTime() - start.getTime()) / DAY > MAX_DAYS) problem = `Choose at most ${MAX_DAYS} days at a time.`;
    label = from === to ? formatDate(start) : `${formatDate(start)} to ${formatDate(new Date(end.getTime() - DAY))}`;
  } else {
    month = isMonth(sp.month) ? sp.month : todayIst().slice(0, 7);
    const [y, mo] = month.split("-").map(Number);
    start = new Date(`${month}-01T00:00:00+05:30`);
    end = new Date(`${mo === 12 ? `${y + 1}-01` : `${y}-${String(mo + 1).padStart(2, "0")}`}-01T00:00:00+05:30`);
    label = start.toLocaleDateString("en-IN", { month: "long", year: "numeric", timeZone: "Asia/Kolkata" });
  }

  const range = { gte: start, lt: end };
  // An order belongs to the day its bill is dated, which is the day it was paid.
  const orders = problem
    ? []
    : await prisma.order.findMany({
        where: {
          status: { in: [...CONFIRMED] },
          paymentStatus: { in: [...PAID] },
          OR: [{ invoiceDate: range }, { invoiceDate: null, paidAt: range }, { invoiceDate: null, paidAt: null, createdAt: range }],
        },
        orderBy: [{ paidAt: "asc" }, { createdAt: "asc" }],
        include: { items: true },
      });

  const settings = await getSettings();
  // Bill numbers are given in date order, the same way opening a single invoice does.
  const bills: { order: (typeof orders)[number]; invoiceNumber: string; invoiceDate: Date }[] = [];
  for (const order of orders) {
    const inv = await ensureInvoiceNumber(order.id);
    if (inv) bills.push({ order, ...inv });
  }
  const total = bills.reduce((n, b) => n + b.order.total, 0);

  return (
    <>
      <div className="no-print">
        <Link href="/admin/orders" className="text-sm font-medium text-muted hover:text-rose">← Orders</Link>
        <PageHead title={`Bills: ${label}`} subtitle={`${bills.length} bill${bills.length === 1 ? "" : "s"} · ${formatINR(total)} billed`} />
        <BillsPicker month={month} from={from} to={to} />
        {bills.length > 0 && (
          <div className="mb-6 flex flex-wrap items-center gap-4">
            <PrintButton />
            <p className="text-sm text-muted">Choose “Save as PDF” in the print window to download all {bills.length} bills as one file, one bill per page.</p>
          </div>
        )}
        {problem && <p role="alert" className="mb-6 bg-blush p-4 text-sm font-medium text-berry">{problem}</p>}
        {!problem && bills.length === 0 && <p className="card p-10 text-center text-sm text-muted">No paid, confirmed orders for {label}.</p>}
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
