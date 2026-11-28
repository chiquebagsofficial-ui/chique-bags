import { refreshStore } from "@/lib/revalidate";
import { z } from "zod";
import { adminGuard, ok, parseBody } from "@/lib/api";
import { saveSettings } from "@/lib/settings";
import { parseWhatsappNumbers } from "@/lib/whatsapp";

export const dynamic = "force-dynamic";

const schema = z.object({
  announcement: z.string().trim().max(200),
  giftBoxEnabled: z.boolean(),
  giftBoxFee: z.number().int().min(0),
  giftBoxImage: z.string().trim().max(400),
  storyImage: z.string().trim().max(400),
  contactEmail: z.string().trim().email(),
  contactPhone: z.string().trim().max(30),
  whatsapp: z.string().trim().max(120).refine((v) => v === "" || parseWhatsappNumbers(v).length > 0, "Enter WhatsApp numbers such as 9817742416, 8708863593"),
  instagram: z.string().trim().max(200),
  address: z.string().trim().max(240),
  ownerEmail: z.string().trim().email().or(z.literal("")),
  legalName: z.string().trim().max(120),
  taxName: z.string().trim().max(120),
  taxAddress: z.string().trim().max(300),
  gstin: z.string().trim().toUpperCase().regex(/^$|^\d{2}[A-Z]{5}\d{4}[A-Z][A-Z\d]Z[A-Z\d]$/, "Enter a valid 15-character GSTIN"),
  gstRate: z.number().min(0).max(40),
  hsnCode: z.string().trim().max(10),
  businessState: z.string().trim().max(60),
});

export async function PUT(req: Request) {
  const denied = await adminGuard();
  if (denied) return denied;
  refreshStore("settings");
  const parsed = await parseBody(req, schema);
  if ("error" in parsed) return parsed.error;
  const d = parsed.data;
  await saveSettings({
    announcement: d.announcement,
    giftBoxEnabled: String(d.giftBoxEnabled),
    giftBoxFee: String(d.giftBoxFee),
    giftBoxImage: d.giftBoxImage,
    storyImage: d.storyImage,
    contactEmail: d.contactEmail,
    contactPhone: d.contactPhone,
    whatsapp: d.whatsapp,
    instagram: d.instagram,
    address: d.address,
    ownerEmail: d.ownerEmail,
    legalName: d.legalName,
    taxName: d.taxName,
    taxAddress: d.taxAddress,
    gstin: d.gstin,
    gstRate: String(d.gstRate),
    hsnCode: d.hsnCode,
    businessState: d.businessState,
  });
  return ok();
}
