import { redirect } from "next/navigation";

// Banners are managed inside Settings.
export default function AdminBanners() {
  redirect("/admin/settings#banners");
}
