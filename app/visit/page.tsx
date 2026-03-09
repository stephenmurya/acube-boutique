import type { Metadata } from "next";
import { Clock3, Mail, MapPinned, MessageCircle, Navigation } from "lucide-react";

import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Visit",
};

const hours = [
  ["Monday", "9:00 AM - 8:00 PM"],
  ["Tuesday", "9:00 AM - 8:00 PM"],
  ["Wednesday", "9:00 AM - 8:00 PM"],
  ["Thursday", "9:00 AM - 8:00 PM"],
  ["Friday", "9:00 AM - 8:00 PM"],
  ["Saturday", "9:00 AM - 8:00 PM"],
  ["Sunday", "Closed"],
];

const whatsappLink =
  "https://api.whatsapp.com/send?text=Hello%20ACube%20Boutique%2C%20I%27d%20like%20to%20book%20a%20styling%20session.";

export default function VisitPage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-[#111111] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(167,93,67,0.32),transparent_28%)]" />
        <div className="page-shell relative section-space pb-12 pt-28 sm:pt-32">
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div className="max-w-3xl">
              <p className="text-[0.72rem] uppercase tracking-[0.38em] text-white/55">
                Visit & Contact
              </p>
              <h1 className="mt-5 font-display text-6xl leading-[0.9] sm:text-7xl lg:text-[6.8rem]">
                Visit the Wuse boutique and style the look in person.
              </h1>
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
              <p className="text-sm leading-7 text-white/72">
                Walk in for a browse, plan an appointment for styling support, or send an
                inquiry before you arrive. The space is designed for discovery and fit.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="page-shell grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-6">
            <div className="surface-card p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-accent/10 p-3 text-accent">
                  <Clock3 className="h-5 w-5" />
                </span>
                <div>
                  <p className="eyebrow">Operating Hours</p>
                  <p className="mt-1 text-sm leading-6 text-ink/65">
                    Mon-Sat 9 AM - 8 PM
                  </p>
                </div>
              </div>

              <div className="mt-6 divide-y divide-ink/10">
                {hours.map(([day, time]) => (
                  <div key={day} className="flex items-center justify-between gap-4 py-4">
                    <p className="text-sm uppercase tracking-[0.22em] text-ink/55">{day}</p>
                    <p className="text-sm font-medium text-ink">{time}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="surface-card p-6 sm:p-7">
              <p className="eyebrow">Direct Contact</p>
              <div className="mt-5 space-y-4 text-sm text-ink/72">
                <div className="flex items-center gap-3">
                  <MapPinned className="h-5 w-5 text-accent" />
                  <span>5a Lingu Cres, Wuse, Abuja, Nigeria</span>
                </div>
                <div className="flex items-center gap-3">
                  <MessageCircle className="h-5 w-5 text-accent" />
                  <span>WhatsApp styling bookings available daily</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-accent" />
                  <span>hello@acubeboutique.com</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="overflow-hidden rounded-[2rem] border border-ink/10 bg-white shadow-soft">
              <div className="relative min-h-[24rem] bg-[linear-gradient(145deg,rgba(17,17,17,0.96),rgba(167,93,67,0.7))] p-6 text-white sm:p-8">
                <div className="absolute inset-0 bg-editorial-grid bg-[size:3.75rem_3.75rem] opacity-[0.08]" />
                <div className="relative flex h-full flex-col justify-between">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[0.68rem] uppercase tracking-[0.3em] text-white/72">
                      <Navigation className="h-3.5 w-3.5" />
                      Map Placeholder
                    </div>
                    <h2 className="mt-5 max-w-md font-display text-5xl leading-none sm:text-6xl">
                      5a Lingu Cres, Wuse, Abuja
                    </h2>
                    <p className="mt-4 max-w-md text-sm leading-7 text-white/72">
                      Positioned for easy access in Wuse, with room to browse, fit, and
                      style full looks in a calm boutique setting.
                    </p>
                  </div>

                  <a
                    href="https://www.google.com/maps/search/?api=1&query=5a+Lingu+Cres,+Wuse,+Abuja"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-4 text-xs font-semibold uppercase tracking-[0.3em] text-ink sm:w-auto"
                  >
                    Open In Maps
                    <MapPinned className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-[1fr_1.05fr]">
              <div className="surface-card p-5 sm:p-6">
                <p className="eyebrow">WhatsApp Styling</p>
                <h3 className="mt-4 font-display text-4xl leading-none text-ink">
                  Book a styling session before you arrive.
                </h3>
                <p className="mt-4 text-sm leading-7 text-ink/68">
                  Share your event, mood board, or wardrobe gap and arrive with a sharper edit waiting.
                </p>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-4 text-xs font-semibold uppercase tracking-[0.3em] text-white"
                >
                  Book a Styling Session via WhatsApp
                  <MessageCircle className="h-4 w-4" />
                </a>
              </div>

              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
