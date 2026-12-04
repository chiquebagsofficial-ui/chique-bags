import type { MetadataRoute } from "next";
import { appUrl } from "@/lib/utils";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: [
        "/admin", "/api", "/account", "/checkout", "/cart", "/wishlist", "/login", "/signup", "/forgot-password", "/track", "/order-success", "/order-failed",
        // Endless search and sort combinations of the shop page are not worth crawling.
        "/*?*sort=", "/*?*q=",
      ] }],
    sitemap: appUrl("/sitemap.xml"),
  };
}
