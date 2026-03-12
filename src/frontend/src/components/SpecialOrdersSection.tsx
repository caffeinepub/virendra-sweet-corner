import { Gift, Star, Users } from "lucide-react";
import { motion } from "motion/react";

const features = [
  {
    icon: Users,
    title: "Wedding & Bulk Orders",
    description:
      "Large quantity orders for shaadi, parties, and functions. We cater to all scales from intimate gatherings to grand celebrations.",
  },
  {
    icon: Star,
    title: "Festival Specials",
    description:
      "Custom hampers and special preparations for Diwali, Holi, Raksha Bandhan, Eid, and all major Indian festivals.",
  },
  {
    icon: Gift,
    title: "Gift Packaging",
    description:
      "Premium decorative boxes and elegant packaging for gifting loved ones on any occasion — birthdays, anniversaries, and more.",
  },
];

export default function SpecialOrdersSection() {
  return (
    <section
      id="special-orders"
      className="py-20 md:py-28 relative overflow-hidden"
      aria-labelledby="special-orders-heading"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.20 0.11 13) 0%, oklch(0.28 0.13 15) 60%, oklch(0.35 0.12 20) 100%)",
      }}
    >
      {/* Decorative pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M40 0 L43 12 L55 12 L45.5 19.5 L48.5 31.5 L40 24.5 L31.5 31.5 L34.5 19.5 L25 12 L37 12 Z' fill='%23D4AF37'/%3E%3C/svg%3E")`,
          backgroundSize: "80px 80px",
        }}
        aria-hidden="true"
      />

      {/* Decorative glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, oklch(0.62 0.22 52 / 0.12) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-gold text-sm font-semibold tracking-widest uppercase mb-2">
            For Every Occasion
          </p>
          <h2
            id="special-orders-heading"
            className="font-playfair text-4xl md:text-5xl font-bold text-cream mb-3"
          >
            Special Orders
          </h2>
          <div className="ornament-divider max-w-xs mx-auto" aria-hidden="true">
            <span className="text-gold text-xl">✦</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative"
          >
            <div
              className="absolute -inset-3 rounded-2xl"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.74 0.16 88 / 0.3), oklch(0.62 0.22 52 / 0.2))",
              }}
              aria-hidden="true"
            />
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src="/assets/generated/special-orders.dim_800x500.jpg"
                alt="Special orders and wedding bulk orders at Virendra Sweet Corner"
                className="w-full h-72 md:h-96 object-cover"
              />
              {/* Overlay gradient */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, oklch(0.20 0.11 13 / 0.6) 0%, transparent 60%)",
                }}
                aria-hidden="true"
              />
              {/* Caption */}
              <div className="absolute bottom-4 left-4 right-4">
                <p className="font-playfair text-xl font-bold text-cream">
                  Celebrate Every Moment
                </p>
                <p className="text-cream/70 text-sm mt-1">
                  With the finest traditional sweets
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: Feature Cards */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.15 } },
            }}
            className="flex flex-col gap-5"
          >
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  variants={{
                    hidden: { opacity: 0, x: 20 },
                    visible: { opacity: 1, x: 0 },
                  }}
                  transition={{ duration: 0.55 }}
                  className="group flex items-start gap-4 p-5 rounded-xl transition-all duration-300 hover:translate-x-1"
                  style={{
                    background: "oklch(1 0 0 / 0.06)",
                    border: "1px solid oklch(0.74 0.16 88 / 0.2)",
                    backdropFilter: "blur(4px)",
                  }}
                >
                  <div
                    className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.74 0.16 88 / 0.2), oklch(0.62 0.22 52 / 0.15))",
                      border: "1px solid oklch(0.74 0.16 88 / 0.3)",
                    }}
                  >
                    <Icon className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <h3 className="font-playfair text-lg font-semibold text-cream mb-1.5">
                      {feature.title}
                    </h3>
                    <p className="text-cream/65 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}

            {/* CTA Button */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 10 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.5 }}
              className="pt-2"
            >
              <a
                href={`https://wa.me/91XXXXXXXXXX?text=${encodeURIComponent("Hi, I'd like to enquire about special/bulk orders. Please share more details.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-8 py-4 text-base font-semibold text-foreground rounded-full transition-all duration-300 hover:scale-105 hover:shadow-gold shadow-md"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.74 0.16 88), oklch(0.60 0.15 80))",
                  color: "oklch(0.18 0.10 12)",
                }}
                aria-label="Enquire about special orders on WhatsApp"
              >
                <WhatsAppIcon className="w-5 h-5" />
                Enquire on WhatsApp
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
