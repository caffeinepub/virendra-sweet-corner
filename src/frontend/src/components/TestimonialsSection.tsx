import { Quote } from "lucide-react";
import { motion } from "motion/react";

const testimonials = [
  {
    name: "Ramesh Kumar",
    location: "Tundla",
    rating: 5,
    text: "The kaju katli here is absolutely divine! My family has been buying sweets from Virendra Sweet Corner for over 10 years. Best shop in town!",
    initials: "RK",
  },
  {
    name: "Priya Sharma",
    location: "Firozabad",
    rating: 5,
    text: "We ordered sweets for our daughter's wedding — the quality and quantity were perfect. Very professional and hygienic. Highly recommended!",
    initials: "PS",
  },
  {
    name: "Suresh Agarwal",
    location: "Tundla",
    rating: 5,
    text: "The samosas and kachori are amazing — fresh and crispy every time. Morning snacks from Virendra Sweet Corner is a daily ritual for our family!",
    initials: "SA",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div
      className="flex gap-0.5"
      aria-label={`${count} out of 5 stars`}
      role="img"
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill={star <= count ? "oklch(0.74 0.16 88)" : "oklch(0.88 0.04 80)"}
          aria-hidden="true"
        >
          <path d="M8 1l1.85 3.75L14 5.38l-3 2.92.71 4.13L8 10.25l-3.71 2.18.71-4.13-3-2.92 4.15-.63z" />
        </svg>
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section
      className="py-20 md:py-28 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(to bottom, oklch(0.96 0.03 88), oklch(0.98 0.02 90))",
      }}
      aria-labelledby="testimonials-heading"
    >
      {/* Decorative element */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16 opacity-30"
        style={{
          background:
            "linear-gradient(to bottom, transparent, oklch(0.74 0.16 88))",
        }}
        aria-hidden="true"
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-saffron text-sm font-semibold tracking-widest uppercase mb-2">
            Customer Love
          </p>
          <h2
            id="testimonials-heading"
            className="font-playfair text-4xl md:text-5xl font-bold text-maroon mb-3"
          >
            What Our Customers Say
          </h2>
          <div className="ornament-divider max-w-xs mx-auto" aria-hidden="true">
            <span className="text-gold text-xl">✦</span>
          </div>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.article
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.12 }}
              className="relative p-7 rounded-2xl flex flex-col gap-4 group hover:-translate-y-1 transition-transform duration-300"
              style={{
                background: "oklch(0.99 0.01 90)",
                boxShadow:
                  "0 2px 20px 0 oklch(0.28 0.13 15 / 0.07), inset 0 0 0 1px oklch(0.74 0.16 88 / 0.2)",
              }}
            >
              {/* Quote icon */}
              <div
                className="absolute top-6 right-6 w-10 h-10 rounded-full flex items-center justify-center opacity-20 group-hover:opacity-40 transition-opacity"
                aria-hidden="true"
              >
                <Quote
                  className="w-6 h-6"
                  style={{ color: "oklch(0.74 0.16 88)" }}
                />
              </div>

              {/* Stars */}
              <StarRating count={t.rating} />

              {/* Text */}
              <blockquote>
                <p className="text-foreground/75 leading-relaxed italic text-sm">
                  &ldquo;{t.text}&rdquo;
                </p>
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-3 pt-2 border-t border-gold/20 mt-auto">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-cream flex-shrink-0"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.28 0.13 15), oklch(0.62 0.22 52))",
                  }}
                  aria-hidden="true"
                >
                  {t.initials}
                </div>
                <div>
                  <p className="font-semibold text-maroon text-sm font-playfair">
                    {t.name}
                  </p>
                  <p className="text-xs text-foreground/50">{t.location}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
