import { clsx } from "@/lib/clsx";
import { KMark } from "./Wordmark";

/**
 * Hand-built, abstract interface mockups. These are deliberately
 * skeletal — they demonstrate craft and layout sensibility without
 * fabricating real products, brands, or data.
 *
 * All mockups are decorative and hidden from assistive technology;
 * the surrounding sections carry the meaning in real text.
 */

export function BrowserFrame({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={clsx(
        "overflow-hidden rounded-lg border border-gold/15 bg-noir-soft shadow-card",
        className,
      )}
    >
      <div className="flex items-center gap-2 border-b border-gold/10 bg-noir-panel px-4 py-3">
        <span className="h-2 w-2 rounded-full bg-cream/15" />
        <span className="h-2 w-2 rounded-full bg-cream/15" />
        <span className="h-2 w-2 rounded-full bg-gold/40" />
        <span className="ml-3 h-4 flex-1 max-w-[220px] rounded-full bg-cream/[0.06]" />
      </div>
      {children}
    </div>
  );
}

export function PhoneFrame({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={clsx(
        "overflow-hidden rounded-[1.6rem] border border-gold/20 bg-noir-soft p-1.5 shadow-card",
        className,
      )}
    >
      <div className="overflow-hidden rounded-[1.2rem] bg-noir-panel">
        <div className="mx-auto mt-2 h-1 w-12 rounded-full bg-cream/10" />
        {children}
      </div>
    </div>
  );
}

/* Small building blocks ------------------------------------------------ */

function Bar({ className }: { className?: string }) {
  return <div className={clsx("rounded-full bg-cream/[0.08]", className)} />;
}

function GoldBar({ className }: { className?: string }) {
  return <div className={clsx("rounded-full bg-gold/50", className)} />;
}

function Block({ className }: { className?: string }) {
  return (
    <div
      className={clsx(
        "rounded-md border border-cream/[0.05] bg-cream/[0.04]",
        className,
      )}
    />
  );
}

/* Full mockups ---------------------------------------------------------- */

/** Editorial, restrained website hero — luxury services layout. */
export function EditorialMockup() {
  return (
    <BrowserFrame>
      <div className="space-y-5 p-6 sm:p-8">
        <div className="flex items-center justify-between">
          <GoldBar className="h-2.5 w-14" />
          <div className="flex gap-3">
            <Bar className="h-2 w-8" />
            <Bar className="h-2 w-8" />
            <Bar className="h-2 w-8" />
          </div>
        </div>
        <div className="space-y-3 pt-4">
          <Bar className="h-5 w-4/5 bg-cream/20" />
          <Bar className="h-5 w-3/5 bg-cream/20" />
          <Bar className="h-2.5 w-2/5" />
        </div>
        <div className="flex gap-3 pt-1">
          <div className="h-8 w-24 rounded-sm bg-gold-grad opacity-80" />
          <div className="h-8 w-24 rounded-sm border border-gold/30" />
        </div>
        <div className="grid grid-cols-3 gap-3 pt-3">
          <Block className="h-16" />
          <Block className="h-16" />
          <Block className="h-16" />
        </div>
      </div>
    </BrowserFrame>
  );
}

/** E-commerce storefront — product grid with a featured item. */
export function CommerceMockup() {
  return (
    <BrowserFrame>
      <div className="space-y-4 p-6 sm:p-8">
        <div className="flex items-center justify-between">
          <GoldBar className="h-2.5 w-12" />
          <div className="flex items-center gap-3">
            <Bar className="h-2 w-10" />
            <div className="h-4 w-4 rounded-full border border-gold/40" />
          </div>
        </div>
        <div className="grid grid-cols-5 gap-3 pt-2">
          <div className="col-span-3 space-y-2 rounded-md border border-gold/15 bg-cream/[0.03] p-4">
            <div className="mx-auto h-20 w-20 rounded-full bg-gold-grad opacity-30" />
            <Bar className="mx-auto h-2.5 w-24 bg-cream/20" />
            <GoldBar className="mx-auto h-2 w-12" />
          </div>
          <div className="col-span-2 grid grid-rows-2 gap-3">
            <Block className="h-full" />
            <Block className="h-full" />
          </div>
        </div>
        <div className="flex items-center justify-between pt-1">
          <Bar className="h-2 w-20" />
          <div className="h-7 w-28 rounded-sm bg-gold-grad opacity-80" />
        </div>
      </div>
    </BrowserFrame>
  );
}

/** Operations dashboard — panels, chart, activity feed. */
export function DashboardMockup() {
  return (
    <BrowserFrame>
      <div className="grid grid-cols-4 gap-3 p-5 sm:p-6">
        <div className="col-span-1 space-y-2.5 rounded-md border border-cream/[0.05] bg-cream/[0.02] p-3">
          <GoldBar className="h-2 w-10" />
          <Bar className="h-2 w-full" />
          <Bar className="h-2 w-4/5" />
          <Bar className="h-2 w-full" />
          <Bar className="h-2 w-3/5" />
        </div>
        <div className="col-span-3 space-y-3">
          <div className="grid grid-cols-3 gap-3">
            <Block className="h-12" />
            <Block className="h-12" />
            <div className="h-12 rounded-md border border-gold/25 bg-gold/[0.08]" />
          </div>
          {/* Abstract bar chart */}
          <div className="flex h-24 items-end gap-2 rounded-md border border-cream/[0.05] bg-cream/[0.02] p-3">
            {[35, 55, 40, 70, 52, 85, 64, 92].map((h, i) => (
              <div
                key={i}
                style={{ height: `${h}%` }}
                className={clsx(
                  "flex-1 rounded-t-sm",
                  i >= 5 ? "bg-gold/60" : "bg-cream/10",
                )}
              />
            ))}
          </div>
          <div className="flex items-center gap-3">
            <div className="h-2 w-2 rounded-full bg-gold" />
            <Bar className="h-2 flex-1" />
            <Bar className="h-2 w-10" />
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}

/** Automation workflow — connected nodes, n8n-style. */
export function AutomationMockup() {
  return (
    <BrowserFrame>
      <div aria-hidden="true" className="p-5 sm:p-6">
        <svg viewBox="0 0 400 190" className="w-full">
          <defs>
            <linearGradient id="wire-gold" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#d4af37" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#d4af37" stopOpacity="0.7" />
            </linearGradient>
          </defs>
          {/* Connections */}
          <path
            d="M88 60 C 130 60, 130 60, 168 60"
            stroke="url(#wire-gold)"
            strokeWidth="1.5"
            fill="none"
          />
          <path
            d="M248 60 C 290 60, 280 40, 316 40"
            stroke="url(#wire-gold)"
            strokeWidth="1.5"
            fill="none"
          />
          <path
            d="M248 60 C 290 60, 280 120, 316 120"
            stroke="url(#wire-gold)"
            strokeWidth="1.5"
            fill="none"
          />
          <path
            d="M88 150 C 130 150, 130 130, 168 78"
            stroke="url(#wire-gold)"
            strokeWidth="1.5"
            fill="none"
          />
          {/* Nodes */}
          {[
            { x: 18, y: 38, label: "New enquiry" },
            { x: 18, y: 128, label: "Form submit" },
            { x: 168, y: 38, label: "AI qualify" },
            { x: 316, y: 18, label: "CRM sync" },
            { x: 316, y: 98, label: "Auto reply" },
          ].map((n, i) => (
            <g key={i}>
              <rect
                x={n.x}
                y={n.y}
                width="80"
                height="44"
                rx="8"
                fill={i === 2 ? "rgba(212,175,55,0.10)" : "rgba(244,236,217,0.03)"}
                stroke={i === 2 ? "rgba(212,175,55,0.5)" : "rgba(212,175,55,0.18)"}
              />
              <circle cx={n.x + 14} cy={n.y + 22} r="4" fill="#d4af37" opacity="0.7" />
              <rect
                x={n.x + 26}
                y={n.y + 14}
                width="42"
                height="5"
                rx="2.5"
                fill="rgba(244,236,217,0.18)"
              />
              <rect
                x={n.x + 26}
                y={n.y + 26}
                width="28"
                height="4"
                rx="2"
                fill="rgba(244,236,217,0.08)"
              />
            </g>
          ))}
        </svg>
      </div>
    </BrowserFrame>
  );
}

/** Lead pipeline — landing page + funnel stages. */
export function LeadsMockup() {
  return (
    <div className="relative" aria-hidden="true">
      <BrowserFrame>
        <div className="space-y-4 p-6 sm:p-8">
          <div className="space-y-2.5">
            <Bar className="h-4 w-3/4 bg-cream/20" />
            <Bar className="h-2.5 w-1/2" />
          </div>
          <div className="grid grid-cols-5 items-center gap-3">
            <div className="col-span-3 space-y-2">
              <Bar className="h-2 w-full" />
              <Bar className="h-2 w-5/6" />
              <Bar className="h-2 w-4/6" />
            </div>
            <div className="col-span-2 space-y-2 rounded-md border border-gold/25 bg-gold/[0.06] p-3">
              <Bar className="h-2 w-full" />
              <Bar className="h-2 w-full" />
              <div className="h-6 w-full rounded-sm bg-gold-grad opacity-80" />
            </div>
          </div>
          {/* Funnel */}
          <div className="space-y-1.5 pt-2">
            {[100, 72, 46, 28].map((w, i) => (
              <div
                key={i}
                style={{ width: `${w}%` }}
                className={clsx(
                  "mx-auto h-3 rounded-sm",
                  i === 3 ? "bg-gold/70" : "bg-cream/[0.07]",
                )}
              />
            ))}
          </div>
        </div>
      </BrowserFrame>
      <PhoneFrame className="absolute -bottom-6 -right-4 hidden w-24 sm:block">
        <div className="space-y-2 p-3 pb-5">
          <GoldBar className="h-1.5 w-8" />
          <Bar className="h-1.5 w-full" />
          <Bar className="h-1.5 w-4/5" />
          <div className="h-4 w-full rounded-sm bg-gold-grad opacity-80" />
        </div>
      </PhoneFrame>
    </div>
  );
}

/** Brand identity board — mark, type specimen, palette. */
export function BrandMockup() {
  return (
    <div
      aria-hidden="true"
      className="grid grid-cols-2 gap-3 rounded-lg border border-gold/15 bg-noir-soft p-4 shadow-card sm:p-5"
    >
      <div className="flex aspect-[4/3] items-center justify-center rounded-md border border-gold/20 bg-noir-panel">
        <KMark className="h-14 w-14" />
      </div>
      <div className="space-y-3 rounded-md border border-cream/[0.05] bg-cream/[0.02] p-4">
        <p className="font-serif text-2xl text-cream/80">Aa</p>
        <Bar className="h-2 w-full" />
        <Bar className="h-2 w-4/5" />
        <Bar className="h-2 w-3/5" />
      </div>
      <div className="col-span-2 flex gap-2">
        {["bg-noir", "bg-noir-panel", "bg-gold-deep", "bg-gold", "bg-gold-light", "bg-cream"].map(
          (c) => (
            <div
              key={c}
              className={clsx(
                "h-9 flex-1 rounded-sm border border-cream/[0.06]",
                c,
              )}
            />
          ),
        )}
      </div>
      <div className="col-span-2 flex items-center justify-between rounded-md border border-cream/[0.05] bg-cream/[0.02] px-4 py-3">
        <span className="text-[0.6rem] uppercase tracking-luxe text-gold/70">
          Identity System
        </span>
        <GoldBar className="h-1.5 w-16" />
      </div>
    </div>
  );
}
