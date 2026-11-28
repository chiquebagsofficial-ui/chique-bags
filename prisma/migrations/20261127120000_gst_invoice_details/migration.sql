-- GST details from the registration certificate (GSTIN 06BMRPV9955R1ZE) for the invoices.
-- Only settings that are missing or still empty are filled, so anything already typed in Admin > Settings is kept.
INSERT INTO "settings" ("key", "value") VALUES
  ('gstin', '06BMRPV9955R1ZE'),
  ('taxName', 'Priyanka Vohra'),
  ('taxAddress', 'Delhi Panipat Expressway, Near Hemant Sales Corporation, Jagjivan Ram Colony, Panipat, Haryana 132103')
ON CONFLICT ("key") DO UPDATE SET "value" = EXCLUDED."value" WHERE "settings"."value" = '';

-- The business state must match the GSTIN's state code (06 = Haryana): it decides CGST + SGST versus IGST.
INSERT INTO "settings" ("key", "value") VALUES ('businessState', 'Haryana')
ON CONFLICT ("key") DO UPDATE SET "value" = EXCLUDED."value";

-- Confirmed by the owner: all products are HSN 4202 at 5% GST (prices already include it). 18 was only the old form
-- default (never confirmed), so it is replaced; any other rate typed in Admin > Settings is kept.
INSERT INTO "settings" ("key", "value") VALUES ('gstRate', '5')
ON CONFLICT ("key") DO UPDATE SET "value" = EXCLUDED."value" WHERE "settings"."value" IN ('', '0', '18');
INSERT INTO "settings" ("key", "value") VALUES ('hsnCode', '4202')
ON CONFLICT ("key") DO UPDATE SET "value" = EXCLUDED."value" WHERE "settings"."value" = '';
