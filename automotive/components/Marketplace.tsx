"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Vehicle } from "@/lib/types";
import {
  PAGE_SIZE,
  activeFilterCount,
  applyFilters,
  emptyFilters,
  facetOptions,
  fromQuery,
  listFilters,
  sortOptions,
  toQuery,
  type FilterState,
  type ListFilter,
  type RangeFilter,
  type SortKey,
} from "@/lib/filters";
import { categories, countryName, getCategory } from "@/lib/taxonomy";
import { formatMoney } from "@/lib/format";
import { cx } from "@/lib/cx";
import { VehicleCard } from "./VehicleCard";

type Props = {
  vehicles: Vehicle[];
  baseCurrency: string;
  /** Set on category pages: the category is fixed and not user-removable. */
  lockedCategory?: string;
};

const PRICE_STEPS = [50_000, 100_000, 150_000, 250_000, 500_000, 750_000, 1_000_000, 2_000_000, 3_000_000, 5_000_000];
const MILEAGE_STEPS = [1_000, 5_000, 10_000, 25_000, 50_000, 100_000];

function optionLabel(key: ListFilter, value: string) {
  if (key === "country") return countryName(value);
  if (key === "category") return getCategory(value)?.label ?? value;
  return value;
}

export function Marketplace({ vehicles, baseCurrency, lockedCategory }: Props) {
  const base = useMemo(() => {
    const f = emptyFilters();
    if (lockedCategory) f.lists.category = [lockedCategory];
    return f;
  }, [lockedCategory]);

  const [filters, setFilters] = useState<FilterState>(base);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const ready = useRef(false);
  const resultsRef = useRef<HTMLDivElement>(null);

  // Hydrate from the URL once, then keep the URL in sync (shareable filters).
  useEffect(() => {
    setFilters(fromQuery(window.location.search, base));
    ready.current = true;
  }, [base]);

  useEffect(() => {
    if (!ready.current) return;
    const url = window.location.pathname + toQuery(filters, lockedCategory);
    window.history.replaceState(null, "", url);
  }, [filters, lockedCategory]);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  const results = useMemo(() => applyFilters(vehicles, filters), [vehicles, filters]);
  const pageCount = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const page = Math.min(filters.page, pageCount);
  const pageItems = results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const years = useMemo(() => {
    const ys = vehicles.map((v) => v.year);
    const out: number[] = [];
    for (let y = Math.max(...ys); y >= Math.min(...ys); y--) out.push(y);
    return out;
  }, [vehicles]);

  const update = (fn: (f: FilterState) => void, keepPage = false) =>
    setFilters((prev) => {
      const next = structuredClone(prev);
      fn(next);
      if (!keepPage) next.page = 1;
      return next;
    });

  const toggle = (key: ListFilter, value: string) =>
    update((f) => {
      const list = f.lists[key];
      f.lists[key] = list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
      // Removing a manufacturer drops its now-orphaned model selections.
      if (key === "make") {
        const validModels = new Set(
          vehicles.filter((v) => !f.lists.make.length || f.lists.make.includes(v.make)).map((v) => v.model),
        );
        f.lists.model = f.lists.model.filter((m) => validModels.has(m));
      }
    });

  const setRange = (key: RangeFilter, bound: "min" | "max", value: string) =>
    update((f) => {
      f.ranges[key][bound] = value === "" ? undefined : Number(value);
    });

  const goToPage = (p: number) => {
    update((f) => {
      f.page = p;
    }, true);
    resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const clearAll = () => setFilters({ ...structuredClone(base), sort: filters.sort });

  const lockedCount = lockedCategory ? 1 : 0;
  const activeCount = activeFilterCount(filters) - lockedCount;

  /* Active filter pills */
  const pills: { label: string; remove: () => void }[] = [];
  if (filters.q) pills.push({ label: `“${filters.q}”`, remove: () => update((f) => void (f.q = "")) });
  for (const { id } of listFilters) {
    for (const value of filters.lists[id]) {
      if (id === "category" && value === lockedCategory) continue;
      pills.push({ label: optionLabel(id, value), remove: () => toggle(id, value) });
    }
  }
  const rangeLabel: Record<RangeFilter, (n: number) => string> = {
    price: (n) => formatMoney(n, baseCurrency),
    year: (n) => String(n),
    mileage: (n) => `${n.toLocaleString("en-US")} km`,
  };
  for (const key of ["price", "year", "mileage"] as RangeFilter[]) {
    const { min, max } = filters.ranges[key];
    if (min === undefined && max === undefined) continue;
    const name = key === "price" ? "Price" : key === "year" ? "Year" : "Mileage";
    const text =
      min !== undefined && max !== undefined
        ? `${rangeLabel[key](min)} – ${rangeLabel[key](max)}`
        : min !== undefined
          ? `from ${rangeLabel[key](min)}`
          : `up to ${rangeLabel[key](max!)}`;
    pills.push({
      label: `${name} ${text}`,
      remove: () =>
        update((f) => {
          f.ranges[key] = {};
        }),
    });
  }
  if (filters.hideSold) pills.push({ label: "Hiding sold", remove: () => update((f) => void (f.hideSold = false)) });

  const panel = (
    <FilterPanel
      vehicles={vehicles}
      filters={filters}
      years={years}
      baseCurrency={baseCurrency}
      lockedCategory={lockedCategory}
      onToggle={toggle}
      onRange={setRange}
      onHideSold={(v) => update((f) => void (f.hideSold = v))}
    />
  );

  return (
    <div className="container-house pb-28">
      {/* Category navigation */}
      <nav aria-label="Vehicle categories" className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
        <ul className="flex min-w-max gap-2 py-8">
          <li>
            <Link href="/vehicles/" className={cx("chip", !lockedCategory && "chip-active")} aria-current={!lockedCategory ? "page" : undefined}>
              All vehicles
            </Link>
          </li>
          {categories.map((c) => (
            <li key={c.id}>
              <Link
                href={`/vehicles/category/${c.id}/`}
                className={cx("chip", lockedCategory === c.id && "chip-active")}
                aria-current={lockedCategory === c.id ? "page" : undefined}
              >
                {c.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div ref={resultsRef} className="scroll-mt-24 lg:grid lg:grid-cols-[280px_1fr] lg:gap-12">
        {/* Desktop filters */}
        <aside aria-label="Filters" className="hidden lg:block">
          <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pb-10 pr-2">
            <div className="flex items-baseline justify-between border-b border-line pb-4">
              <h2 className="text-[0.65rem] font-medium uppercase tracking-house text-paper">Refine</h2>
              {activeCount > 0 ? (
                <button type="button" onClick={clearAll} className="text-xs text-mist underline-offset-4 hover:text-gold hover:underline">
                  Clear all
                </button>
              ) : null}
            </div>
            {panel}
          </div>
        </aside>

        <div>
          {/* Toolbar */}
          <div className="flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 sm:max-w-sm">
              <label htmlFor="vehicle-search" className="sr-only">
                Search vehicles
              </label>
              <input
                id="vehicle-search"
                type="search"
                value={filters.q}
                onChange={(e) => update((f) => void (f.q = e.target.value))}
                placeholder="Search make, model or engine"
                className="field py-2 text-sm"
              />
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="chip lg:hidden"
                aria-haspopup="dialog"
              >
                Filters{activeCount > 0 ? ` (${activeCount})` : ""}
              </button>
              <label htmlFor="vehicle-sort" className="sr-only">
                Sort vehicles
              </label>
              <select
                id="vehicle-sort"
                value={filters.sort}
                onChange={(e) => update((f) => void (f.sort = e.target.value as SortKey))}
                className="field min-w-[13rem] py-2 text-sm"
              >
                {sortOptions.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 py-5">
            <p aria-live="polite" className="mr-3 text-xs uppercase tracking-wide2 text-mist">
              {results.length} {results.length === 1 ? "vehicle" : "vehicles"}
            </p>
            {pills.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={p.remove}
                className="inline-flex items-center gap-2 bg-ink-600 px-3 py-1.5 text-xs text-paper transition-colors hover:bg-ink-500"
                aria-label={`Remove filter: ${p.label}`}
              >
                {p.label}
                <span aria-hidden="true" className="text-mist">
                  ×
                </span>
              </button>
            ))}
            {pills.length > 1 ? (
              <button type="button" onClick={clearAll} className="text-xs text-mist underline underline-offset-4 hover:text-gold">
                Clear all
              </button>
            ) : null}
          </div>

          {pageItems.length ? (
            <ul className="grid gap-px bg-line sm:grid-cols-2 xl:grid-cols-3">
              {pageItems.map((v, i) => (
                <li key={v.slug} className="flex bg-ink [&>article]:flex-1">
                  <VehicleCard vehicle={v} priority={page === 1 && i < 3} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="border border-line px-6 py-20 text-center">
              <p className="font-display text-lg uppercase text-paper">No vehicles match</p>
              <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-mist">
                Try widening your filters — or let us search for you. Many exceptional vehicles never reach
                the open market.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <button type="button" onClick={clearAll} className="chip">
                  Clear filters
                </button>
                <Link href="/contact/?service=sourcing" className="chip chip-active">
                  Request a vehicle search
                </Link>
              </div>
            </div>
          )}

          {pageCount > 1 ? (
            <nav aria-label="Pagination" className="mt-12 flex items-center justify-center gap-2">
              <button
                type="button"
                disabled={page === 1}
                onClick={() => goToPage(page - 1)}
                className="chip disabled:pointer-events-none disabled:opacity-30"
              >
                Previous
              </button>
              {Array.from({ length: pageCount }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => goToPage(p)}
                  aria-current={p === page ? "page" : undefined}
                  className={cx("chip min-w-[2.75rem] justify-center", p === page && "chip-active")}
                >
                  {p}
                </button>
              ))}
              <button
                type="button"
                disabled={page === pageCount}
                onClick={() => goToPage(page + 1)}
                className="chip disabled:pointer-events-none disabled:opacity-30"
              >
                Next
              </button>
            </nav>
          ) : null}
        </div>
      </div>

      {/* Mobile filter drawer */}
      {drawerOpen ? (
        <div role="dialog" aria-modal="true" aria-label="Filters" className="fixed inset-0 z-[60] flex flex-col bg-ink lg:hidden">
          <div className="container-house flex h-20 shrink-0 items-center justify-between border-b border-line">
            <h2 className="text-[0.7rem] font-medium uppercase tracking-house">Refine</h2>
            <button type="button" onClick={() => setDrawerOpen(false)} className="text-sm text-mist hover:text-paper">
              Close
            </button>
          </div>
          <div className="container-house flex-1 overflow-y-auto pb-10">{panel}</div>
          <div className="container-house flex shrink-0 gap-3 border-t border-line py-4">
            <button type="button" onClick={clearAll} className="chip flex-1 justify-center">
              Clear
            </button>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              className="flex-[2] bg-paper py-3 text-[0.68rem] font-medium uppercase tracking-house text-ink"
            >
              Show {results.length} {results.length === 1 ? "vehicle" : "vehicles"}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */

function FilterPanel({
  vehicles,
  filters,
  years,
  baseCurrency,
  lockedCategory,
  onToggle,
  onRange,
  onHideSold,
}: {
  vehicles: Vehicle[];
  filters: FilterState;
  years: number[];
  baseCurrency: string;
  lockedCategory?: string;
  onToggle: (key: ListFilter, value: string) => void;
  onRange: (key: RangeFilter, bound: "min" | "max", value: string) => void;
  onHideSold: (v: boolean) => void;
}) {
  const r = filters.ranges;
  return (
    <div className="divide-y divide-line">
      <fieldset className="py-6">
        <legend className="float-left w-full text-[0.62rem] font-medium uppercase tracking-house text-mist">
          Price ({baseCurrency})
        </legend>
        <div className="clear-both grid grid-cols-2 gap-4 pt-3">
          <RangeSelect
            label="Minimum price"
            value={r.price.min}
            options={PRICE_STEPS}
            format={(n) => formatMoney(n, baseCurrency)}
            placeholder="No min"
            onChange={(v) => onRange("price", "min", v)}
          />
          <RangeSelect
            label="Maximum price"
            value={r.price.max}
            options={PRICE_STEPS}
            format={(n) => formatMoney(n, baseCurrency)}
            placeholder="No max"
            onChange={(v) => onRange("price", "max", v)}
          />
        </div>
        <p className="mt-3 text-[0.65rem] leading-relaxed text-fog">
          Converted at indicative rates. Price-on-application vehicles are hidden when a price range is set.
        </p>
      </fieldset>

      <fieldset className="py-6">
        <legend className="float-left w-full text-[0.62rem] font-medium uppercase tracking-house text-mist">Registration year</legend>
        <div className="clear-both grid grid-cols-2 gap-4 pt-3">
          <RangeSelect label="From year" value={r.year.min} options={[...years].reverse()} format={String} placeholder="Any" onChange={(v) => onRange("year", "min", v)} />
          <RangeSelect label="To year" value={r.year.max} options={years} format={String} placeholder="Any" onChange={(v) => onRange("year", "max", v)} />
        </div>
      </fieldset>

      <fieldset className="py-6">
        <legend className="float-left w-full text-[0.62rem] font-medium uppercase tracking-house text-mist">Mileage</legend>
        <div className="clear-both grid grid-cols-2 gap-4 pt-3">
          <RangeSelect label="Minimum mileage" value={r.mileage.min} options={MILEAGE_STEPS} format={(n) => `${n.toLocaleString("en-US")} km`} placeholder="No min" onChange={(v) => onRange("mileage", "min", v)} />
          <RangeSelect label="Maximum mileage" value={r.mileage.max} options={MILEAGE_STEPS} format={(n) => `${n.toLocaleString("en-US")} km`} placeholder="No max" onChange={(v) => onRange("mileage", "max", v)} />
        </div>
      </fieldset>

      {listFilters
        .filter(({ id }) => !(id === "category" && lockedCategory))
        .map(({ id, label }) => {
          const options = facetOptions(vehicles, filters, id);
          if (!options.length) return null;
          const selected = filters.lists[id].length;
          return (
            <details key={id} className="group py-5" open={selected > 0 || id === "make" || id === "category"}>
              <summary className="flex cursor-pointer list-none items-center justify-between text-[0.62rem] font-medium uppercase tracking-house text-mist hover:text-paper [&::-webkit-details-marker]:hidden">
                <span>
                  {label}
                  {selected ? <span className="ml-2 text-gold">{selected}</span> : null}
                </span>
                <span aria-hidden="true" className="text-base leading-none transition-transform duration-300 group-open:rotate-45">
                  +
                </span>
              </summary>
              <ul className="mt-4 space-y-1">
                {options.map(({ value, count }) => {
                  const checked = filters.lists[id].includes(value);
                  const inputId = `f-${id}-${value.replace(/\W+/g, "-")}`;
                  return (
                    <li key={value}>
                      <label htmlFor={inputId} className={cx("flex cursor-pointer items-center gap-3 py-1.5 text-sm transition-colors", count === 0 && !checked ? "text-fog" : "text-mist hover:text-paper", checked && "text-paper")}>
                        <input
                          id={inputId}
                          type="checkbox"
                          checked={checked}
                          onChange={() => onToggle(id, value)}
                          className="peer sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className={cx(
                            "grid h-4 w-4 shrink-0 place-items-center border transition-colors peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gold",
                            checked ? "border-gold bg-gold" : "border-paper/25",
                          )}
                        >
                          {checked ? <span className="h-1.5 w-1.5 bg-ink" /> : null}
                        </span>
                        <span className="flex-1">{optionLabel(id, value)}</span>
                        <span className="text-xs text-fog">{count}</span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </details>
          );
        })}

      <div className="py-6">
        <label className="flex cursor-pointer items-center justify-between gap-3 text-sm text-mist hover:text-paper">
          Hide sold vehicles
          <input
            type="checkbox"
            checked={filters.hideSold}
            onChange={(e) => onHideSold(e.target.checked)}
            className="peer sr-only"
          />
          <span
            aria-hidden="true"
            className={cx(
              "relative h-5 w-9 rounded-full border transition-colors peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gold",
              filters.hideSold ? "border-gold bg-gold/20" : "border-paper/25",
            )}
          >
            <span
              className={cx(
                "absolute top-1/2 h-3 w-3 -translate-y-1/2 rounded-full transition-all duration-300",
                filters.hideSold ? "left-[1.1rem] bg-gold" : "left-1 bg-paper/50",
              )}
            />
          </span>
        </label>
      </div>
    </div>
  );
}

function RangeSelect({
  label,
  value,
  options,
  format,
  placeholder,
  onChange,
}: {
  label: string;
  value?: number;
  options: number[];
  format: (n: number) => string;
  placeholder: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block">
      <span className="sr-only">{label}</span>
      <select value={value ?? ""} onChange={(e) => onChange(e.target.value)} className="field py-2 text-sm">
        <option value="">{placeholder}</option>
        {options.map((n) => (
          <option key={n} value={n}>
            {format(n)}
          </option>
        ))}
      </select>
    </label>
  );
}
