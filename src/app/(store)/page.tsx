import Image from "next/image";
import Link from "next/link";
import { Hand, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import GiftSection from "@/components/store/GiftSection";
import HeroBanners from "@/components/store/HeroBanners";
import ProductCard from "@/components/store/ProductCard";
import ReelsSection from "@/components/store/ReelsSection";
import Testimonials from "@/components/store/Testimonials";
import { DISPLAY_ORDER, getCards, getNavCategories } from "@/lib/catalog";
import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/db";
import { getSettings } from "@/lib/settings";
import { formatINR } from "@/lib/utils";

export const dynamic = "force-dynamic";

const getActiveBanners = unstable_cache(
  () => prisma.banner.findMany({ where: { isActive: true }, orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }], select: { id: true, eyebrow: true, title: true, subtitle: true, ctaText: true, ctaHref: true, cta2Text: true, cta2Href: true, image: true, imageMobile: true, focus: true, theme: true } }),
  ["home-banners"],
  { tags: ["banners"], revalidate: 120 }
);

function SectionHead({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-12 text-center">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="h-display mt-4 text-4xl sm:text-5xl">{title}</h2>
      <span className="rule" />
    </div>
  );
}

const PROMISES = [
  [Hand, "Handcrafted", "Made in small batches in India"],
  [Truck, "Free shipping", "On every order, delivered in 8 to 10 days"],
  [RotateCcw, "Easy exchange", "Report damage within 2 days of delivery"],
  [ShieldCheck, "Secure payment", "UPI, cards and net banking"],
] as const;

/** The four promises. On a computer they sit under the banner; on a phone they move to the bottom of the page, below the reels. */
function Promises({ className }: { className: string }) {
  return (
    <section className={className}>
      <div className="wrap grid grid-cols-2 lg:grid-cols-4">
        {PROMISES.map(([I, t, s], i) => (
          <div key={t} className={`flex flex-col items-center px-3 py-7 text-center lg:py-9 ${i % 2 === 1 ? "border-l border-line" : ""} ${i > 1 ? "border-t border-line lg:border-t-0" : ""} ${i > 0 ? "lg:border-l lg:border-line" : ""}`}>
            <I size={22} strokeWidth={1.2} className="text-gold" />
            <p className="mt-3 text-[0.72rem] font-medium uppercase tracking-[0.2em]">{t}</p>
            <p className="mt-1 text-[0.82rem] text-muted">{s}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default async function HomePage() {
  const [settings, categories, banners, bestsellers, arrivals] = await Promise.all([
    getSettings(),
    getNavCategories(),
    getActiveBanners(),
    getCards({ isBestSeller: true }, 4, DISPLAY_ORDER),
    getCards({}, 4, { createdAt: "desc" }),
  ]);

  return (
    <>
      {banners.length > 0 ? (
        <HeroBanners banners={banners} />
      ) : (
        <section className="bg-blush">
          <div className="wrap py-28 text-center">
            <p className="eyebrow">New season collection</p>
            <h1 className="h-display mt-5 text-5xl sm:text-7xl">Carry elegance in <em>every stride</em></h1>
            <Link prefetch={false} href="/shop" className="btn btn-dark mt-10">Shop the collection</Link>
          </div>
        </section>
      )}

      {/* Promises (computer: under the banner; phone: at the bottom of the page) */}
      <Promises className="hidden border-b border-line lg:block" />

      {/* Collections */}
      {categories.length > 0 && (
        <section className="wrap pt-12 sm:pt-16 lg:pt-24">
          <SectionHead eyebrow="The collection" title="Shop by style" />
          <div className={categories.length === 3 ? "grid gap-x-6 gap-y-12 sm:grid-cols-3" : "grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6"}>
            {categories.map((c) => (
              <Link prefetch={false} key={c.id} href={`/shop?category=${c.slug}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden bg-cream">
                  {c.image && <Image src={c.image} alt="" fill sizes="(min-width:640px) 33vw, 100vw" className="object-cover transition duration-[1200ms] ease-out group-hover:scale-[1.05]" />}
                </div>
                <div className="pt-5 text-center">
                  <h3 className="font-serif text-[1.8rem] leading-tight">{c.name}</h3>
                  {c.description && <p className="mx-auto mt-1.5 max-w-[26ch] text-[0.88rem] text-muted">{c.description}</p>}
                  <span className="link-u mt-3 inline-block text-[0.68rem] font-medium uppercase tracking-[0.24em]">Explore</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Bestsellers */}
      {bestsellers.length > 0 && (
        <section className="wrap pt-28">
          <SectionHead eyebrow="Most loved" title="Bestsellers" />
          <div className="grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-4 lg:gap-x-7">
            {bestsellers.map((p, i) => <ProductCard key={p.id} product={p} priority={i < 2} />)}
          </div>
          <div className="mt-14 text-center"><Link prefetch={false} href="/shop?sort=popular" className="btn btn-line">View all bestsellers</Link></div>
        </section>
      )}

      {/* Story */}
      <section className="mt-28 bg-cream">
        <div className="wrap grid items-center gap-12 py-20 lg:grid-cols-2 lg:gap-24 lg:py-28">
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden bg-line">
              <Image src="/story/stall.jpg" alt="Chique Bags embellished clutches and handbags on display" fill sizes="(min-width:1024px) 45vw, 90vw" className="object-cover" />
            </div>
            <div className="pointer-events-none absolute -bottom-5 -right-5 hidden h-full w-full border border-gold/60 sm:block" aria-hidden />
          </div>
          <div>
            <p className="eyebrow">Our story</p>
            <h2 className="h-display mt-4 text-4xl sm:text-5xl lg:text-[3.2rem]">More than just handbags, a dream we are building <em>together</em></h2>
            <p className="mt-7 max-w-lg text-[1.02rem] leading-[1.85] text-muted">
              Hi, I&rsquo;m Priyanka, the founder of Chique Bags. What began as a little idea has slowly become something I hold incredibly close to my heart.
            </p>
            <p className="mt-4 max-w-lg text-[1.02rem] leading-[1.85] text-muted">
              Every bag we curate, every order we pack and every customer we get to know is a part of this journey.
            </p>
            <Link prefetch={false} href="/about" className="btn btn-line mt-9">Read our story</Link>
          </div>
        </div>
      </section>

      {/* Gifting */}
      {settings.giftBoxEnabled && <GiftSection image={settings.giftBoxImage} fee={settings.giftBoxFee} />}

      {/* Customer reviews */}
      <Testimonials />

      {/* New arrivals */}
      {arrivals.length > 0 && (
        <section className="wrap pt-28">
          <SectionHead eyebrow="Just in" title="New arrivals" />
          <div className="grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-4 lg:gap-x-7">
            {arrivals.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
          <div className="mt-14 text-center"><Link prefetch={false} href="/shop?sort=newest" className="btn btn-line">Shop new arrivals</Link></div>
        </section>
      )}

      {/* Instagram reels */}
      <ReelsSection />

      {/* Equal space above and below: the footer already leaves 112px under it, so the extra margin pulls that to 56px to match the 56px above. */}
      <Promises className="-mb-14 mt-14 border-y border-line lg:hidden" />
    </>
  );
}
