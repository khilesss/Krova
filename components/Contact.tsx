import { Reveal } from "./ui/Reveal";

const inputClasses =
  "w-full rounded-sm border border-gold/15 bg-noir px-4 py-3.5 text-sm text-cream placeholder:text-ash/60 transition-colors duration-300 focus:border-gold focus:outline-none";

const labelClasses =
  "mb-2 block text-[0.65rem] font-medium uppercase tracking-wide2 text-cream/70";

/**
 * Contact form wired for Netlify Forms (this site deploys to Netlify as
 * a static export, so submissions work without a backend). After the
 * first deploy, enable form detection in the Netlify dashboard.
 */
export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden border-t border-gold/10 bg-noir-soft py-28 sm:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-noir-fade"
      />
      <div className="container-luxe relative grid gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <p className="eyebrow mb-4">Start a Project</p>
          <h2
            id="contact-heading"
            className="font-serif text-4xl font-semibold leading-tight text-cream sm:text-5xl"
          >
            Tell us where your business
            <span className="gold-text"> should be</span>
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-ash">
            Share a few details about your project. We'll reply within two
            business days with honest thoughts on whether — and how — we can
            help. No pressure, no automated sales sequence.
          </p>

          <ul className="mt-10 space-y-5">
            {[
              ["Considered", "Every enquiry is read and answered by a person."],
              ["Confidential", "Your plans stay between us, always."],
              ["Clear next steps", "If we're a fit, you'll get a scoped proposal — not a pitch deck."],
            ].map(([title, copy]) => (
              <li key={title} className="flex items-start gap-4">
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold"
                />
                <p className="text-sm leading-relaxed text-cream/80">
                  <strong className="font-medium text-cream">{title}.</strong>{" "}
                  <span className="text-ash">{copy}</span>
                </p>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.15}>
          <form
            name="project-enquiry"
            method="POST"
            data-netlify="true"
            netlify-honeypot="company-website"
            action="/?submitted=true"
            className="rounded-lg border border-gold/15 bg-noir-panel p-8 shadow-card sm:p-10"
          >
            <input type="hidden" name="form-name" value="project-enquiry" />
            {/* Honeypot — hidden from real users */}
            <p className="hidden" aria-hidden="true">
              <label>
                Don&apos;t fill this out: <input name="company-website" />
              </label>
            </p>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className={labelClasses}>
                  Your name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Jane Smith"
                  className={inputClasses}
                />
              </div>
              <div>
                <label htmlFor="email" className={labelClasses}>
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="jane@company.com"
                  className={inputClasses}
                />
              </div>
            </div>

            <div className="mt-6">
              <label htmlFor="business" className={labelClasses}>
                Business name
              </label>
              <input
                id="business"
                name="business"
                type="text"
                autoComplete="organization"
                placeholder="Your company"
                className={inputClasses}
              />
            </div>

            <div className="mt-6">
              <label htmlFor="interest" className={labelClasses}>
                What do you need?
              </label>
              <select
                id="interest"
                name="interest"
                required
                defaultValue=""
                className={inputClasses}
              >
                <option value="" disabled>
                  Select a service
                </option>
                <option>New website</option>
                <option>Website redesign</option>
                <option>Landing page</option>
                <option>Shopify store</option>
                <option>AI automation / n8n workflows</option>
                <option>Lead generation system</option>
                <option>Brand strategy</option>
                <option>SEO / Google Business Profile</option>
                <option>Website maintenance</option>
                <option>Not sure yet — let&apos;s talk</option>
              </select>
            </div>

            <div className="mt-6">
              <label htmlFor="message" className={labelClasses}>
                About your project
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                placeholder="What are you building, and what should it achieve?"
                className={inputClasses}
              />
            </div>

            <button
              type="submit"
              className="mt-8 w-full rounded-sm bg-gold-grad px-8 py-4 text-xs font-medium uppercase tracking-wide2 text-noir shadow-gold-sm transition-all duration-500 ease-luxe hover:-translate-y-0.5 hover:shadow-gold"
            >
              Send Enquiry
            </button>

            <p className="mt-4 text-center text-xs text-ash">
              We reply within two business days.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
