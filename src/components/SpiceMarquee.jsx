const spices = [
  'Turmeric', 'Cardamom', 'Saffron', 'Cumin', 'Chili', 'Cinnamon',
  'Clove', 'Coriander', 'Fennel', 'Fenugreek', 'Star Anise', 'Mustard Seed',
]

export default function SpiceMarquee() {
  const list = [...spices, ...spices] // duplicate for seamless loop

  return (
    <div className="bg-brick py-3 overflow-hidden border-y border-gold/30">
      <div className="flex whitespace-nowrap animate-marquee">
        {list.map((spice, i) => (
          <span key={i} className="mx-6 text-cream/90 font-display italic text-lg flex items-center gap-6">
            {spice}
            <span className="text-gold text-sm">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
