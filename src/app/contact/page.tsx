"use client";
import { social } from "@/components/Footer";

const EMAIL = "imelda@jewelinthemines.com";

const field =
  "w-full border-0 border-b-2 border-line bg-transparent py-2 text-lg text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none";
const label = "text-xs font-semibold uppercase tracking-[0.2em] text-muted";

export default function ContactPage() {
  // No mail server sits behind this form, so the message opens in the visitor's own email app.
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = `${f.get("message")}\n\n${f.get("name")}\n${f.get("email")}`;
    const subject = encodeURIComponent(String(f.get("subject") || "Hello"));
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${encodeURIComponent(body)}`;
  };

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-16">
      <div className="grid gap-12 md:grid-cols-[1fr_1.3fr] md:gap-16">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-accent">Contact</p>
          <h1 className="mt-3 text-4xl font-normal sm:text-6xl">Say hello.</h1>
          <p className="mt-4 max-w-sm leading-relaxed text-muted">
            A question, a story of your own, or just a word.
          </p>
          <a
            href={`mailto:${EMAIL}`}
            className="mt-8 block break-all font-serif text-xl text-ink underline decoration-accent underline-offset-4"
          >
            {EMAIL}
          </a>
          <p className="mt-2 text-sm text-muted">Nairobi, Kenya</p>
          <div className="mt-6 flex gap-3">
            {social.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="grid size-11 place-items-center rounded-full border border-line text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <svg className="size-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
                  <path d={s.d} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        <form onSubmit={submit} className="space-y-6 rounded-2xl border border-line bg-white/60 p-6 sm:p-8">
          <div>
            <label htmlFor="c-name" className={label}>Name</label>
            <input id="c-name" name="name" type="text" required autoComplete="name" className={field} />
          </div>
          <div>
            <label htmlFor="c-email" className={label}>Email</label>
            <input id="c-email" name="email" type="email" required autoComplete="email" className={field} />
          </div>
          <div>
            <label htmlFor="c-subject" className={label}>Subject</label>
            <input id="c-subject" name="subject" type="text" className={field} />
          </div>
          <div>
            <label htmlFor="c-message" className={label}>Message</label>
            <textarea id="c-message" name="message" rows={5} required className={`${field} resize-y`} />
          </div>
          <button
            type="submit"
            className="w-full rounded-full bg-accent px-6 py-3 text-sm font-semibold uppercase tracking-[0.15em] text-white transition hover:opacity-90 active:scale-[0.99] sm:w-auto"
          >
            Send message &rarr;
          </button>
          <p className="text-xs text-muted">This opens your email app with the message ready to send.</p>
        </form>
      </div>
    </main>
  );
}
