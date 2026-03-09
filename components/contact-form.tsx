import { ArrowRight } from "lucide-react";

export function ContactForm() {
  return (
    <form className="surface-card p-5 sm:p-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-xs uppercase tracking-[0.25em] text-ink/45">
            Full Name
          </span>
          <input
            type="text"
            placeholder="Your name"
            className="w-full rounded-full border border-ink/10 bg-white px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink/30 focus:border-accent"
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-xs uppercase tracking-[0.25em] text-ink/45">
            Email
          </span>
          <input
            type="email"
            placeholder="you@example.com"
            className="w-full rounded-full border border-ink/10 bg-white px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink/30 focus:border-accent"
          />
        </label>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-xs uppercase tracking-[0.25em] text-ink/45">
            Styling Need
          </span>
          <select className="w-full rounded-full border border-ink/10 bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-accent">
            <option>Personal styling</option>
            <option>Wardrobe refresh</option>
            <option>Event dressing</option>
            <option>General inquiry</option>
          </select>
        </label>
        <label className="block">
          <span className="mb-2 block text-xs uppercase tracking-[0.25em] text-ink/45">
            Phone
          </span>
          <input
            type="tel"
            placeholder="+234"
            className="w-full rounded-full border border-ink/10 bg-white px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink/30 focus:border-accent"
          />
        </label>
      </div>

      <label className="mt-5 block">
        <span className="mb-2 block text-xs uppercase tracking-[0.25em] text-ink/45">
          Message
        </span>
        <textarea
          rows={6}
          placeholder="Tell us the look, event, or pieces you want help with."
          className="w-full rounded-[1.5rem] border border-ink/10 bg-white px-4 py-4 text-sm text-ink outline-none transition-colors placeholder:text-ink/30 focus:border-accent"
        />
      </label>

      <button
        type="submit"
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-white transition-transform duration-300 hover:-translate-y-0.5"
      >
        Send Inquiry
        <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}
