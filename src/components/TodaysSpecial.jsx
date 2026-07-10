export default function TodaysSpecial() {
  return (
    <section className="bg-charcoal py-16 md:py-20 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <div className="order-2 md:order-1">
          <p className="text-gold uppercase tracking-[0.3em] text-xs mb-3 font-medium">
            Today's Special
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-cream font-semibold mb-4">
            Hyderabadi Dum Biryani
          </h2>
          <p className="text-cream/75 leading-relaxed mb-6">
            Basmati rice layered with slow-cooked marinated lamb, saffron, and caramelized onions,
            sealed and cooked over dying embers in the traditional dum style. Served with raita
            and mirchi ka salan — today only, while it lasts.
          </p>
          <div className="flex items-center gap-4">
            <span className="font-display text-3xl text-gold">₹349</span>
            <span className="text-cream/50 line-through">₹420</span>
          </div>
        </div>
        <div className="order-1 md:order-2 relative">
          <img
            src="https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=900&auto=format&fit=crop"
            alt="Hyderabadi Dum Biryani, today's special"
            className="rounded-2xl w-full h-72 md:h-96 object-cover shadow-2xl"
          />
          <span className="absolute -bottom-4 -left-4 bg-spice text-cream text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-full shadow-lg">
            Chef's Pick
          </span>
        </div>
      </div>
    </section>
  )
}
