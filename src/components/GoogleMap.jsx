export default function GoogleMap() {
  return (
    <section className="px-6 pb-20 md:pb-28 bg-cream">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-spice uppercase tracking-[0.3em] text-xs mb-3 font-medium">
            Find Us
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-charcoal">
            Visit Spice Garden
          </h2>
        </div>
        <div className="rounded-2xl overflow-hidden shadow-md border border-charcoal/10">
          <iframe
            title="Spice Garden location on Google Maps"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.7!2d75.9064!3d17.6599!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDM5JzM2LjAiTiA3NcKwNTQnMjMuMCJF!5e0!3m2!1sen!2sin!4v1690000000000"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <p className="text-center text-charcoal/60 text-sm mt-4">
          Replace the map src above with your exact restaurant location's Google Maps embed link.
        </p>
      </div>
    </section>
  )
}
