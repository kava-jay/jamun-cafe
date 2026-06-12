const ITEMS = ['Jamun Shots', 'Pure Veg', 'Signature Sandwiches', 'Late Night Caf\u00e9', 'Made Fresh Daily', 'Kharadi Pune', 'Swiggy & Zomato'];

export default function Marquee() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div className="relative overflow-hidden border-y border-lime/20 bg-jamun-deep py-4">
      <div className="flex w-max animate-marquee gap-8">
        {row.map((t, i) => (
          <div key={i} className="flex items-center gap-8 whitespace-nowrap">
            <span className="font-display text-xl md:text-2xl font-semibold text-cream/90">{t}</span>
            <span className="text-lime text-2xl">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}
