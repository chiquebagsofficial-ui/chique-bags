import { refreshStore } from "@/lib/revalidate";
import { z } from "zod";
import { adminGuard, ok, parseBody } from "@/lib/api";
import { saveSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

// Only what the Settings page edits. GST, invoice and contact details are fixed in code, so they are not accepted here.
const schema = z.object({
  announcement: z.string().trim().max(200),
  giftBoxEnabled: z.boolean(),
  giftBoxFee: z.number().int("Enter the gift box price in whole rupees").min(0).max(100000),
  giftBoxImage: z.string().trim().max(400).refine((v) => v === "" || /^https:\/\//.test(v), "The photo link must start with https://"),
});

export async function PUT(req: Request) {
  const denied = await adminGuard();
  if (denied) return denied;
  const parsed = await parseBody(req, schema);
  if ("error" in parsed) return parsed.error;
  const d = parsed.data;
  await saveSettings({
    announcement: d.announcement,
    giftBoxEnabled: String(d.giftBoxEnabled),
    giftBoxFee: String(d.giftBoxFee),
    giftBoxImage: d.giftBoxImage,
  });
  // After the save, so the next visitor reads the new values rather than the old cached ones.
  refreshStore("settings");
  return ok();
}
