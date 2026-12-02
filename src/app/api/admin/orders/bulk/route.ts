import { z } from "zod";
import { prisma } from "@/lib/db";
import { adminGuard, ok, parseBody } from "@/lib/api";

export const dynamic = "force-dynamic";

// Moving many orders to Packing at once. Shipped and Delivered stay one at a time: they email the customer and need a courier.
const schema = z.object({
  ids: z.array(z.string().min(1).max(40)).min(1, "Select at least one order").max(100, "Select at most 100 orders at a time"),
  status: z.literal("PROCESSING"),
});

export async function PATCH(req: Request) {
  const denied = await adminGuard();
  if (denied) return denied;
  const parsed = await parseBody(req, schema);
  if ("error" in parsed) return parsed.error;
  const ids = [...new Set(parsed.data.ids)];

  // Only orders that are ready to be packed move: confirmed ones, or cash-on-delivery orders not yet confirmed.
  // Anything cancelled, still awaiting online payment, or already packing, shipped or delivered is left as it is.
  const { count } = await prisma.order.updateMany({
    where: { id: { in: ids }, OR: [{ status: "CONFIRMED" }, { status: "PENDING", paymentMethod: "COD" }] },
    data: { status: "PROCESSING" },
  });
  return ok({ ok: true, updated: count, skipped: ids.length - count });
}
