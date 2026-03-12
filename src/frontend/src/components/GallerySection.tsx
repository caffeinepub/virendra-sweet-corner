import { motion } from "motion/react";

const galleryItems = [
  {
    src: "/assets/generated/shop-interior.dim_600x400.jpg",
    alt: "Inside Virendra Sweet Corner shop — display of fresh sweets",
    caption: "Our Shop",
    span: "md:col-span-1 md:row-span-2",
  },
  {
    src: "/assets/generated/preparation.dim_600x400.jpg",
    alt: "Preparing traditional Indian sweets fresh in the kitchen",
    caption: "Fresh Preparation",
    span: "md:col-span-1",
  },
  {
    src: "/assets/generated/gallery-assorted.dim_600x400.jpg",
    alt: "Assorted colorful Indian sweets beautifully arranged",
    caption: "Assorted Sweets",
    span: "md:col-span-1",
  },
  {
    src: "/assets/generated/hero-banner.dim_1400x700.jpg",
    alt: "Premium Indian sweets collection at Virendra Sweet Corner",
    caption: "Premium Collection",
    span: "md:col-span-2",
  },
];

export default function GallerySection() {
  return (
    <section
      id="gallery"
      className="py-20 md:py-28 relative overflow-hidden bg-cream"
      aria-labelledby="gallery-heading"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-saffron text-sm font-semibold tracking-widest uppercase mb-2">
            A Glimpse Inside
          </p>
          <h2
            id="gallery-heading"
            className="font-playfair text-4xl md:text-5xl font-bold text-maroon mb-3"
          >
            Gallery
          </h2>
          <div className="ornament-divider max-w-xs mx-auto" aria-hidden="true">
            <span className="text-gold text-xl">✦</span>
          </div>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:grid-rows-2">
          {galleryItems.map((item, i) => (
            <motion.figure
              key={item.src}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`relative group overflow-hidden rounded-2xl ${item.span}`}
              style={{ minHeight: "240px" }}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
                style={{ minHeight: "240px" }}
              />
              {/* Hover Overlay */}
              <div
                className="absolute inset-0 flex items-end p-5 transition-opacity duration-300 opacity-0 group-hover:opacity-100"
                style={{
                  background:
                    "linear-gradient(to top, oklch(0.18 0.10 12 / 0.75) 0%, oklch(0.18 0.10 12 / 0.3) 50%, transparent 100%)",
                }}
              >
                <figcaption>
                  <p className="font-playfair text-lg font-semibold text-cream">
                    {item.caption}
                  </p>
                  <p className="text-cream/70 text-sm mt-0.5">
                    Virendra Sweet Corner
                  </p>
                </figcaption>
              </div>

              {/* Gold frame on hover */}
              <div
                className="absolute inset-0 rounded-2xl transition-opacity duration-300 opacity-0 group-hover:opacity-100 pointer-events-none"
                style={{
                  boxShadow: "inset 0 0 0 2px oklch(0.74 0.16 88 / 0.6)",
                }}
                aria-hidden="true"
              />
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
