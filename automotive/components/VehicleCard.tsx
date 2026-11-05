import Link from "next/link";
import type { Vehicle } from "@/lib/types";
import { countryName } from "@/lib/taxonomy";
import { formatLocation, formatMileage, formatPrice, statusLabel } from "@/lib/format";
import { cx } from "@/lib/cx";
import { Photo } from "./ui/Photo";

export function StatusBadge({ vehicle }: { vehicle: Pick<Vehicle, "status"> }) {
  if (vehicle.status === "available") return null;
  return (
    <span
      className={cx(
        "px-2.5 py-1 text-[0.58rem] font-medium uppercase tracking-house",
        vehicle.status === "sold" ? "bg-paper text-ink" : "bg-gold text-ink",
      )}
    >
      {statusLabel(vehicle.status)}
    </span>
  );
}

export function DemoBadge() {
  return (
    <span className="border border-paper/25 bg-ink/70 px-2.5 py-1 text-[0.58rem] font-medium uppercase tracking-house text-paper backdrop-blur">
      Demonstration
    </span>
  );
}

export function VehicleCard({ vehicle, priority }: { vehicle: Vehicle; priority?: boolean }) {
  const cover = vehicle.images[0];
  return (
    <article className="group relative flex flex-col bg-ink-800 transition-colors duration-500 hover:bg-ink-700">
      <Link
        href={`/vehicles/${vehicle.slug}/`}
        className="absolute inset-0 z-10"
        aria-label={`${vehicle.title} — view details`}
      />
      <div className="relative aspect-[4/3] overflow-hidden">
        <div className="h-full w-full transition-transform duration-[1200ms] ease-house group-hover:scale-[1.04]">
          <Photo
            src={cover?.src ?? ""}
            alt={cover?.alt ?? vehicle.title}
            priority={priority}
            placeholderLabel={vehicle.demo ? "Demonstration · Image pending" : "Image pending"}
            compact
          />
        </div>
        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          {vehicle.demo ? <DemoBadge /> : null}
          <StatusBadge vehicle={vehicle} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-[0.62rem] font-medium uppercase tracking-house text-gold">
          {vehicle.year} · {vehicle.make}
        </p>
        <h3 className="mt-2 font-display text-lg uppercase leading-snug text-paper">
          {vehicle.model}
          {vehicle.variant ? <span className="text-mist"> {vehicle.variant}</span> : null}
        </h3>

        <dl className="mb-6 mt-5 grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-mist">
          <div>
            <dt className="sr-only">Mileage</dt>
            <dd>{formatMileage(vehicle.mileageKm)}</dd>
          </div>
          <div>
            <dt className="sr-only">Condition</dt>
            <dd>{vehicle.condition}</dd>
          </div>
          <div>
            <dt className="sr-only">Body type</dt>
            <dd>{vehicle.bodyType}</dd>
          </div>
          <div>
            <dt className="sr-only">Power</dt>
            <dd>{vehicle.powerHp.toLocaleString("en-US")} hp</dd>
          </div>
          <div>
            <dt className="sr-only">Fuel</dt>
            <dd>{vehicle.fuelType}</dd>
          </div>
          <div>
            <dt className="sr-only">Transmission</dt>
            <dd>{vehicle.transmission}</dd>
          </div>
        </dl>

        <div className="mt-auto flex items-end justify-between gap-4 border-t border-line pt-5">
          <div>
            <p className="sr-only">Price</p>
            <p className={cx("text-base text-paper", vehicle.status === "sold" && "text-fog line-through")}>
              {formatPrice(vehicle)}
            </p>
            <p className="mt-1 text-[0.68rem] text-fog">
              {formatLocation(vehicle.city, countryName(vehicle.country))}
            </p>
          </div>
          <span
            aria-hidden="true"
            className="mb-1 block h-px w-6 bg-paper/40 transition-all duration-500 ease-house group-hover:w-10 group-hover:bg-gold"
          />
        </div>
      </div>
    </article>
  );
}
