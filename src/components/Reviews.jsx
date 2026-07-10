const reviews = [
  { name: 'Ananya R.', text: 'The biryani tastes exactly like my grandmother\'s. Rich, layered, and not overly oily. Became our Sunday ritual.', rating: 5 },
  { name: 'Karan M.', text: 'Butter chicken here is unmatched in the city. The naan is always fresh off the tandoor.', rating: 5 },
  { name: 'Priya S.', text: 'Cozy ambience and the staff remembers our order every time. Great for family dinners.', rating: 4 },
]

function Stars({ count }) {
  return (
    <div className="flex gap-1 mb-3">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={i < count ? 'text-gold' : 'text-charcoal/20'}>★</span>
      ))}
    </div>
  )
}

export default function Reviews() {
  return (
    <section className="py-20 md:py-28 px-6 bg-brick">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-gold uppercase tracking-[0.3em] text-xs mb-3 font-medium">
            Kind Words
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-cream">
            What Our Guests Say
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((r) => (
            <div key={r.name} className="bg-cream/95 rounded-2xl p-6 shadow-lg flex flex-col">
              <Stars count={r.rating} />
              <p className="text-charcoal/75 leading-relaxed mb-6 flex-1">"{r.text}"</p>
              <p className="font-display font-semibold text-charcoal">{r.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
