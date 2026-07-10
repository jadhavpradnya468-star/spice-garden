const images = [
  { src: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=700&auto=format&fit=crop', tall: true },
  { src: '/GulabJamun.jpg', tall: false },
  { src: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?q=80&w=700&auto=format&fit=crop', tall: false },
  { src: '/paneertikka.jpg', tall: true },
  { src: '/chicken65.jpg', tall: false },
  { src: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=700&auto=format&fit=crop', tall: false },
  {src:'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?q=80&w=600&auto=format&fit=crop',tall:false }
]

export default function Gallery() {
  return (
    <section id="gallery" className="py-20 md:py-28 px-6 bg-cream">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-spice uppercase tracking-[0.3em] text-xs mb-3 font-medium">
            A Peek Inside
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-charcoal">
            Gallery
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {images.map((img, i) => (
            <div
              key={i}
              className={`overflow-hidden rounded-2xl shadow-md group ${img.tall ? 'row-span-2' : ''}`}
            >
              <img
                src={img.src}
                alt={`Spice Garden gallery image ${i + 1}`}
                className={`w-full ${img.tall ? 'h-72 md:h-[27rem]' : 'h-40 md:h-56'} object-cover group-hover:scale-110 transition-transform duration-500`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
