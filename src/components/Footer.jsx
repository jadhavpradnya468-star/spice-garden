export default function Footer() {
  const year = new Date().getFullYear()

  const scrollTo = (href) => (e) => {
    e.preventDefault()
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-charcoal text-cream pt-16 pb-8 px-6">
      <div className="max-w-6xl mx-auto grid sm:grid-cols-2 md:grid-cols-4 gap-10 mb-12">
        <div>
          <h3 className="font-display text-2xl font-semibold mb-4">
            Spice <span className="text-gold">Garden</span>
          </h3>
          <p className="text-cream/60 text-sm leading-relaxed">
            Authentic Indian cuisine, slow-cooked recipes, and a warm table since 1999.
          </p>
        </div>

        <div>
          <h4 className="uppercase text-xs tracking-widest text-gold mb-4 font-semibold">Explore</h4>
          <ul className="space-y-2 text-sm text-cream/70">
            <li><a href="#home" onClick={scrollTo('#home')} className="hover:text-gold transition-colors">Home</a></li>
            <li><a href="#menu" onClick={scrollTo('#menu')} className="hover:text-gold transition-colors">Menu</a></li>
            <li><a href="#about" onClick={scrollTo('#about')} className="hover:text-gold transition-colors">About Us</a></li>
            <li><a href="#gallery" onClick={scrollTo('#gallery')} className="hover:text-gold transition-colors">Gallery</a></li>
            <li><a href="#contact" onClick={scrollTo('#contact')} className="hover:text-gold transition-colors">Contact</a></li>
          </ul>
        </div>

        <div>
          <h4 className="uppercase text-xs tracking-widest text-gold mb-4 font-semibold">Hours</h4>
          <ul className="space-y-2 text-sm text-cream/70">
            <li>Mon – Fri: 11:00 AM – 11:00 PM</li>
            <li>Sat – Sun: 10:00 AM – 12:00 AM</li>
          </ul>
        </div>

        <div>
          <h4 className="uppercase text-xs tracking-widest text-gold mb-4 font-semibold">Contact</h4>
          <ul className="space-y-2 text-sm text-cream/70">
            <li>123 Spice Lane, Sholapur, MH</li>
            <li>+91 99999 99999</li>
            <li>hello@spicegarden.com</li>
          </ul>
          <div className="flex gap-3 mt-4">
            {['facebook', 'instagram', 'twitter'].map((s) => (
              <a
                key={s}
                href="#"
                aria-label={s}
                className="w-9 h-9 rounded-full border border-cream/20 flex items-center justify-center hover:border-gold hover:text-gold transition-colors text-xs"
              >
                {s[0].toUpperCase()}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-cream/10 pt-6 text-center text-cream/50 text-xs">
        © {year} Spice Garden. All rights reserved.
      </div>
    </footer>
  )
}
