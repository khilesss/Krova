import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Enquiry received",
  robots: { index: false },
};

/** Shown after a no-JavaScript form submission. */
export default function ThanksPage() {
  return (
    <section className="flex min-h-[80vh] items-center pb-24 pt-40">
      <div className="container-house">
        <Eyebrow>Enquiry received</Eyebrow>
        <h1 className="mt-6 font-display text-4xl uppercase leading-tight text-paper sm:text-6xl">Thank you.</h1>
        <p className="mt-8 max-w-lg text-base leading-relaxed text-mist">
          Your enquiry has been received and will be handled personally and in confidence. We&apos;ll be in touch
          shortly.
        </p>
        <div className="mt-12 flex flex-col gap-3 sm:flex-row">
          <Button href="/vehicles/">Browse vehicles</Button>
          <Button href="/" variant="outline">
            Return home
          </Button>
        </div>
      </div>
    </section>
  );
}
