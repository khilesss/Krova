"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { services } from "@/lib/taxonomy";

type Props = {
  /** slug → title, used to prefill "Vehicle of interest" from ?vehicle= */
  vehicles: Record<string, string>;
};

type State = "idle" | "sending" | "sent" | "error";

/**
 * Enquiry form for Netlify Forms. The same fields are declared in
 * /public/__forms.html so Netlify detects the form at deploy time;
 * submissions appear in the Netlify dashboard (Forms → enquiry).
 */
export function ContactForm({ vehicles }: Props) {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, setState] = useState<State>("idle");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const form = formRef.current;
    if (!form) return;
    const service = params.get("service");
    if (service && services.some((s) => s.id === service)) {
      (form.elements.namedItem("service") as HTMLSelectElement).value = service;
    }
    const vehicle = params.get("vehicle");
    if (vehicle) {
      (form.elements.namedItem("vehicle") as HTMLInputElement).value = vehicles[vehicle] ?? vehicle;
      if (!service) (form.elements.namedItem("service") as HTMLSelectElement).value = "brokerage";
    }
  }, [vehicles]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    setState("sending");
    try {
      const body = new URLSearchParams(new FormData(form) as unknown as Record<string, string>).toString();
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
      });
      if (!res.ok) throw new Error(String(res.status));
      setState("sent");
      form.reset();
    } catch {
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div role="status" className="border border-line p-10 sm:p-14">
        <p className="text-[0.62rem] font-medium uppercase tracking-house text-gold">Enquiry received</p>
        <h2 className="mt-6 font-display text-2xl uppercase leading-snug text-paper">Thank you.</h2>
        <p className="mt-5 max-w-md text-base leading-relaxed text-mist">
          Your enquiry has been received and will be handled personally and in confidence. We&apos;ll be in touch
          shortly.
        </p>
        <Link href="/vehicles/" className="mt-10 inline-flex text-[0.65rem] font-medium uppercase tracking-house text-paper underline decoration-gold/50 underline-offset-8 hover:text-gold">
          Continue browsing vehicles
        </Link>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      name="enquiry"
      method="POST"
      action="/contact/thanks/"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={onSubmit}
      className="space-y-9"
      noValidate={false}
    >
      <input type="hidden" name="form-name" value="enquiry" />
      <p className="hidden">
        <label>
          Leave this empty: <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <div className="grid gap-9 sm:grid-cols-2">
        <Field id="name" label="Full name" required>
          <input id="name" name="name" type="text" required autoComplete="name" className="field" />
        </Field>
        <Field id="email" label="Email" required>
          <input id="email" name="email" type="email" required autoComplete="email" className="field" />
        </Field>
        <Field id="phone" label="Phone">
          <input id="phone" name="phone" type="tel" autoComplete="tel" className="field" placeholder="Include country code" />
        </Field>
        <Field id="service" label="Service required" required>
          <select id="service" name="service" required defaultValue="" className="field">
            <option value="" disabled>
              Select a service
            </option>
            {services.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field id="vehicle" label="Vehicle of interest">
        <input
          id="vehicle"
          name="vehicle"
          type="text"
          list="vehicle-options"
          className="field"
          placeholder="Make, model, year or specification"
        />
        <datalist id="vehicle-options">
          {Object.values(vehicles).map((title) => (
            <option key={title} value={title} />
          ))}
        </datalist>
      </Field>

      <Field id="message" label="Additional information">
        <textarea
          id="message"
          name="message"
          rows={5}
          className="field resize-y"
          placeholder="Timeline, budget, specification, or anything we should know"
        />
      </Field>

      <div className="flex flex-col gap-6 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-xs leading-relaxed text-fog">
          Your details are used only to respond to this enquiry and are never shared.
        </p>
        <button
          type="submit"
          disabled={state === "sending"}
          className="group inline-flex items-center justify-center gap-3 bg-paper px-10 py-4 text-[0.7rem] font-medium uppercase tracking-house text-ink transition-colors duration-500 hover:bg-gold disabled:opacity-60"
        >
          {state === "sending" ? "Sending…" : "Submit enquiry"}
        </button>
      </div>

      {state === "error" ? (
        <p role="alert" className="border border-red-400/30 px-5 py-4 text-sm text-red-200">
          Your enquiry couldn&apos;t be sent just now. Please try again in a moment.
        </p>
      ) : null}
    </form>
  );
}

function Field({
  id,
  label,
  required,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
        {required ? (
          <span className="text-gold" aria-hidden="true">
            {" "}
            *
          </span>
        ) : null}
      </label>
      <div className="mt-2">{children}</div>
    </div>
  );
}
