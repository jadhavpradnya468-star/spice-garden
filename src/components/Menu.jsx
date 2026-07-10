import { useState } from 'react'

const categories = ['All', 'Starters', 'Mains', 'Breads', 'Desserts']

const items = [
  { name: 'Paneer Tikka', category: 'Starters', price: '₹220', desc: 'Char-grilled cottage cheese, smoked spices.', img: '/paneertikka.jpg' },
  { name: 'Chicken 65', category: 'Starters', price: '₹260', desc: 'Fiery, curry-leaf tempered classic.', img: '/chicken65.jpg' },
  { name: 'Butter Chicken', category: 'Mains', price: '₹340', desc: 'Tomato-cashew gravy, smoked butter finish.', img: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=600&auto=format&fit=crop' },
  { name: 'Palak Paneer', category: 'Mains', price: '₹280', desc: 'Spinach purée, home-set cottage cheese.', img: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?q=80&w=600&auto=format&fit=crop' },
  { name: 'Garlic Naan', category: 'Breads', price: '₹80', desc: 'Tandoor-charred, roasted garlic butter.', img: 'https://images.unsplash.com/photo-1756821752957-00bfcadc3748?q=80&w=600&auto=format&fit=crop' },
  { name: 'Gulab Jamun', category: 'Desserts', price: '₹120', desc: 'Warm milk dumplings in cardamom syrup.', img: '/GulabJamun.jpg' },
]

export default function Menu() {
  const [active, setActive] = useState('All')
  const filtered = active === 'All' ? items : items.filter((i) => i.category === active)

  return (
    <section id="menu" className="py-20 md:py-28 px-6 bg-cream">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-spice uppercase tracking-[0.3em] text-xs mb-3 font-medium">
            What We Serve
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-charcoal">
            Our Menu
          </h2>
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors border ${
                active === cat
                  ? 'bg-spice text-cream border-spice'
                  : 'border-charcoal/20 text-charcoal/70 hover:border-spice hover:text-spice'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((item) => (
            <div
              key={item.name}
              className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-display text-xl font-semibold text-charcoal">{item.name}</h3>
                  <span className="text-spice font-semibold whitespace-nowrap ml-2">{item.price}</span>
                </div>
                <p className="text-charcoal/60 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
