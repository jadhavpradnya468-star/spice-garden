const stats = [
  { value: '25+', label: 'Years of Flavor' },
  { value: '40', label: 'Signature Dishes' },
  { value: '4', label: 'Generations of Recipes' },
]

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 px-6 bg-charcoal">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800&auto=format&fit=crop"
            alt="Chef preparing spices at Spice Garden"
            className="rounded-2xl w-full h-96 object-cover shadow-2xl"
          />
        </div>
        <div>
          <p className="text-gold uppercase tracking-[0.3em] text-xs mb-3 font-medium">
            Our Story
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-cream mb-5">
            A Kitchen Built on Family Recipes
          </h2>
          <p className="text-cream/75 leading-relaxed mb-4">
            Spice Garden began in 1999 as a single tandoor stall run by the Sharma family. Every
            recipe on our menu today traces back to a grandmother's notebook — spice blends ground
            fresh each morning, gravies simmered for hours, and bread baked to order.
          </p>
          <p className="text-cream/75 leading-relaxed mb-8">
            We still believe in the same idea: honest ingredients, patient cooking, and a table
            that feels like home.
          </p>
          <div className="grid grid-cols-3 gap-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center border-l border-gold/20 first:border-l-0 pl-4 first:pl-0">
                <p className="font-display text-3xl text-gold font-semibold">{s.value}</p>
                <p className="text-cream/60 text-xs uppercase tracking-wide mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
