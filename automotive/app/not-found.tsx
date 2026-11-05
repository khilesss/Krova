import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Section";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center pb-24 pt-40">
      <div className="container-house">
        <Eyebrow>404</Eyebrow>
        <h1 className="mt-6 font-display text-4xl uppercase leading-tight text-paper sm:text-6xl">
          This road ends here.
        </h1>
        <p className="mt-8 max-w-lg text-base leading-relaxed text-mist">
          The page you were looking for has moved, or the vehicle is no longer listed.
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
