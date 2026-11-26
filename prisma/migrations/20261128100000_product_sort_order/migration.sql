-- Display order of products in the shop (lower shows first; products with the same number show the newest first).
-- Every existing product gets 100, so the shop looks exactly as before until an order is set in Admin > Products.
ALTER TABLE "products" ADD COLUMN "sortOrder" INTEGER NOT NULL DEFAULT 100;

CREATE INDEX "products_isActive_sortOrder_createdAt_idx" ON "products"("isActive", "sortOrder", "createdAt");
