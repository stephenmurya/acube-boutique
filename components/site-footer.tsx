import Link from "next/link";
import { ArrowRight, Camera, Clock3, Mail, MapPin, MessageCircle } from "lucide-react";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/collections", label: "Collections" },
  { href: "/about", label: "Brand Story" },
  { href: "/visit", label: "Visit Us" },
];

export function SiteFooter() {
  return (
    <footer className="mt-12 border-t border-ink/10 bg-[#111111] text-white">
      <div className="page-shell py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.9fr_0.8fr_1fr]">
          <div className="max-w-md">
            <p className="eyebrow !text-white/45">ACube Boutique</p>
            <h2 className="mt-4 font-display text-4xl leading-none sm:text-5xl">
              Editorial dressing with Abuja ease.
            </h2>
            <p className="mt-4 text-sm leading-7 text-white/70">
              Contemporary fashion, elevated accessories, and one-on-one styling
              curated for women who want presence without excess.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-[0.25em] text-white/75 transition-colors hover:border-white/25 hover:text-white"
              >
                <Camera className="h-4 w-4" />
                Instagram
              </a>
              <a
                href="https://api.whatsapp.com/send?text=Hello%20ACube%20Boutique%2C%20I%27d%20like%20to%20book%20a%20styling%20session."
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-[0.25em] text-white/75 transition-colors hover:border-white/25 hover:text-white"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <p className="eyebrow !text-white/45">Store Hours</p>
            <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5">
              <div className="flex items-center gap-3 text-white/80">
                <Clock3 className="h-5 w-5 text-accent" />
                <span className="text-sm uppercase tracking-[0.2em]">
                  Mon - Sat
                </span>
              </div>
              <p className="mt-4 font-display text-3xl">9 AM - 8 PM</p>
              <div className="mt-6 flex items-start gap-3 text-sm leading-7 text-white/65">
                <MapPin className="mt-1 h-4 w-4 text-accent" />
                <p>5a Lingu Cres, Wuse, Abuja, Nigeria</p>
              </div>
            </div>
          </div>

          <div>
            <p className="eyebrow !text-white/45">Quick Links</p>
            <div className="mt-4 grid gap-3">
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm uppercase tracking-[0.25em] text-white/70 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="eyebrow !text-white/45">Newsletter</p>
            <form className="mt-4 space-y-4 rounded-[1.75rem] border border-white/10 bg-white/5 p-5">
              <p className="text-sm leading-7 text-white/70">
                Receive seasonal drops, styling notes, and in-store event invites.
              </p>
              <label className="block">
                <span className="mb-2 block text-xs uppercase tracking-[0.25em] text-white/45">
                  Email Address
                </span>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full rounded-full border border-white/10 bg-black/10 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/30 focus:border-accent"
                />
              </label>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-white"
              >
                Subscribe
                <ArrowRight className="h-4 w-4" />
              </button>
              <div className="flex items-center gap-2 text-xs text-white/45">
                <Mail className="h-3.5 w-3.5" />
                hello@acubeboutique.com
              </div>
            </form>
          </div>
        </div>
      </div>
    </footer>
  );
}
