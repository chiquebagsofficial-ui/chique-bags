import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Instagram } from "@/components/icons";
import type { Settings } from "@/lib/settings";

export default function Footer({ settings, categories }: { settings: Settings; categories: { name: string; slug: string }[] }) {
  const link = "text-[0.88rem] text-white/65 transition hover:text-white";
  return (
    <footer className="mt-28">
      <div className="bg-ink text-white">
        <div className="wrap grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div>
            {/* The logo has black lettering, so on the dark footer it sits on a light panel. */}
            <span className="inline-block rounded-sm bg-white px-4 py-2"><Image src="/logo.svg" alt="Chique Bags" width={267} height={113} unoptimized className="h-14 w-auto" /></span>
            <p className="mt-6 max-w-xs text-[0.9rem] leading-relaxed text-white/65">
              Handcrafted luxury embellished bags finished with gold hardware and made with care in India.
            </p>
            {settings.instagram && (
              <a href={settings.instagram} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-[0.85rem] text-white/80 hover:text-white"><Instagram size={18} /> @chiquebagsofficial</a>
            )}
          </div>

          <div>
            <h3 className="text-[0.68rem] font-medium uppercase tracking-[0.3em] text-gold">Shop</h3>
            <ul className="mt-5 space-y-3">
              <li><Link prefetch={false} href="/shop" className={link}>All bags</Link></li>
              {categories.map((c) => <li key={c.slug}><Link prefetch={false} href={`/shop?category=${c.slug}`} className={link}>{c.name}</Link></li>)}
              <li><Link prefetch={false} href="/shop?sale=1" className={link}>Sale</Link></li>
              <li><Link prefetch={false} href="/gifting" className={link}>Gifting</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-[0.68rem] font-medium uppercase tracking-[0.3em] text-gold">Care</h3>
            <ul className="mt-5 space-y-3">
              <li><Link prefetch={false} href="/track" className={link}>Track your order</Link></li>
              <li><Link prefetch={false} href="/shipping" className={link}>Shipping &amp; delivery</Link></li>
              <li><Link prefetch={false} href="/returns" className={link}>Returns &amp; exchange</Link></li>
              <li><Link prefetch={false} href="/terms" className={link}>Terms &amp; conditions</Link></li>
              <li><Link prefetch={false} href="/privacy" className={link}>Privacy policy</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-[0.68rem] font-medium uppercase tracking-[0.3em] text-gold">Contact</h3>
            <ul className="mt-5 space-y-3 text-[0.88rem] text-white/65">
              {settings.contactEmail && <li className="flex items-center gap-2.5"><Mail size={15} /> <a href={`mailto:${settings.contactEmail}`} className="hover:text-white">{settings.contactEmail}</a></li>}
              {settings.contactPhone && <li className="flex items-center gap-2.5"><Phone size={15} /> {settings.contactPhone}</li>}
              {settings.address && <li className="flex items-center gap-2.5"><MapPin size={15} /> {settings.address}</li>}
              <li><Link prefetch={false} href="/contact" className="text-white underline underline-offset-4">Write to us</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="wrap flex flex-col justify-between gap-2 py-6 text-[0.72rem] uppercase tracking-[0.18em] text-white/45 sm:flex-row">
            <p>© {new Date().getFullYear()} Chique Bags</p>
            <p>Prepaid orders · UPI · Cards · Net banking</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
