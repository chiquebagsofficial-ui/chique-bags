/** Chooses which bills to open: a whole month, or any dates from one day to another. Plain forms, no script needed. */
const todayIst = () => new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

export default function BillsPicker({ month, from, to, action = "/admin/orders/bills" }: { month?: string; from?: string; to?: string; action?: string }) {
  const today = todayIst();
  return (
    <div className="card mb-6 space-y-4 p-4">
      <p className="label !mb-0">Bills for accounting</p>
      <form action={action} className="flex flex-wrap items-end gap-3">
        <div><label className="label" htmlFor="bills-month">By month</label><input id="bills-month" name="month" type="month" required defaultValue={month ?? today.slice(0, 7)} className="input !w-auto" /></div>
        <button className="btn btn-line btn-sm">Show bills</button>
      </form>
      <form action={action} className="flex flex-wrap items-end gap-3 border-t border-line pt-4">
        <div><label className="label" htmlFor="bills-from">Or choose dates: from</label><input id="bills-from" name="from" type="date" required defaultValue={from ?? today.slice(0, 8) + "01"} max={today} className="input !w-auto" /></div>
        <div><label className="label" htmlFor="bills-to">To (including this day)</label><input id="bills-to" name="to" type="date" required defaultValue={to ?? today} max={today} className="input !w-auto" /></div>
        <button className="btn btn-line btn-sm">Show bills</button>
      </form>
      <p className="text-xs text-muted">Includes every paid order that is confirmed, packed, shipped or delivered, by the date it was paid. Cancelled orders and unpaid ones are left out.</p>
    </div>
  );
}
