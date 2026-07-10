export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1728910156510-77488f19b152?q=80&w=1920&auto=format&fit=crop')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/80 via-charcoal/60 to-charcoal" />

      {/* Ambient rising steam particles - signature motion */}
      <div className="absolute inset-0 pointer-events-none">
        {[10, 25, 45, 65, 80, 92].map((left, i) => (
          <span
            key={i}
            className="absolute bottom-0 w-2 h-2 rounded-full bg-gold/40 blur-sm animate-rise"
            style={{ left: `${left}%`, animationDelay: `${i * 0.6}s` }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center px-6 max-w-3xl animate-fadeUp">
        <p className="text-gold uppercase tracking-[0.3em] text-xs md:text-sm mb-4 font-medium">
          Est. in the heart of the spice trail
        </p>
        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl text-cream font-semibold leading-tight mb-6">
          Spice <span className="italic text-gold">Garden</span>
        </h1>
        <p className="text-cream/85 text-base md:text-lg mb-10 leading-relaxed max-w-xl mx-auto">
          Slow-simmered curries, tandoor smoke, and recipes carried down four generations —
          plated fresh for you, every single day.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#menu"
            onClick={(e) => {
              e.preventDefault()
              document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="bg-spice hover:bg-brick transition-colors text-cream px-8 py-3 rounded-full font-semibold w-full sm:w-auto"
          >
            View Menu
          </a>
          <a
            href="https://wa.me/919999999999?text=Hi%20Spice%20Garden%2C%20I%27d%20like%20to%20place%20an%20order"
            target="_blank"
            rel="noreferrer"
            className="border border-cream/40 hover:border-gold hover:text-gold transition-colors text-cream px-8 py-3 rounded-full font-semibold w-full sm:w-auto"
          >
            Order on WhatsApp
          </a>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-cream/60 text-xs uppercase tracking-widest animate-bounce">
        Scroll
      </div>
    </section>
  )
}
