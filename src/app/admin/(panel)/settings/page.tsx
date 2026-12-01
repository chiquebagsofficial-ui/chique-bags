import BannersManager from "@/components/admin/BannersManager";
import { PageHead } from "@/components/admin/ui";
import SettingsForm from "@/components/admin/SettingsForm";
import { prisma } from "@/lib/db";
import { getSettings } from "@/lib/settings";

export const metadata = { title: "Settings" };
export const dynamic = "force-dynamic";

export default async function AdminSettings() {
  const [settings, banners] = await Promise.all([
    getSettings(),
    prisma.banner.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] }),
  ]);
  return (
    <>
      <PageHead title="Settings" subtitle="Announcement bar, gift box and homepage banners" />
      <SettingsForm initial={settings} />

      <section className="mt-12" id="banners">
        <h2 className="font-serif text-2xl font-semibold">Homepage banners</h2>
        <p className="mb-5 mt-1 text-sm text-muted">The large slides at the top of the homepage. Two or three work best. Banner changes are saved on their own, not with the Save settings button above.</p>
        <BannersManager banners={banners.map((b) => ({ ...b, createdAt: undefined }))} />
      </section>
    </>
  );
}
