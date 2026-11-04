const items = ["Hand Coachbuilt", "24K Gilded", "V12 Power", "Limited Allocation"];

export function Marquee() {
  // Duplicate the list so the -50% translate loop is seamless.
  const loop = [...items, ...items, ...items, ...items];

  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-y border-gold/15 bg-noir-soft py-4"
    >
      <div className="flex w-max animate-marquee gap-10">
        {loop.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-10 whitespace-nowrap font-serif text-xl italic text-gold"
          >
            {item}
            <span className="text-gold/40">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
