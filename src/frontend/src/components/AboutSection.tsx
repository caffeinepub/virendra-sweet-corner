import { Clock, Heart, Leaf, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";

const highlights = [
  {
    icon: Leaf,
    title: "100% Pure Ingredients",
    description:
      "We use only the finest, freshest ingredients — no artificial flavors or preservatives.",
  },
  {
    icon: Clock,
    title: "Made Fresh Daily",
    description:
      "Every sweet and snack is prepared fresh every morning to ensure maximum taste and quality.",
  },
  {
    icon: ShieldCheck,
    title: "Trusted Since Years",
    description:
      "Generations of families in Tundla have trusted us for their celebrations and daily indulgence.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-20 md:py-28 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(to bottom, oklch(0.98 0.02 90), oklch(0.96 0.03 88))",
      }}
      aria-labelledby="about-heading"
    >
      {/* Decorative background motif */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23B8860B' fill-rule='evenodd'%3E%3Cpath d='M30 0l3.09 9.51h10l-8.09 5.88 3.09 9.51L30 19.02l-8.09 5.88 3.09-9.51-8.09-5.88h10z'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: "60px 60px",
        }}
        aria-hidden="true"
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.12 } },
          }}
          className="text-center mb-16"
        >
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="text-saffron text-sm font-semibold tracking-widest uppercase mb-2"
          >
            Who We Are
          </motion.p>
          <motion.h2
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            id="about-heading"
            className="font-playfair text-4xl md:text-5xl font-bold text-maroon mb-3"
          >
            Our Story
          </motion.h2>
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="ornament-divider max-w-xs mx-auto"
            aria-hidden="true"
          >
            <span className="text-gold text-xl">✦</span>
          </motion.div>
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Story Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div
              className="relative p-8 rounded-2xl"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.99 0.01 90) 0%, oklch(0.97 0.03 88) 100%)",
                boxShadow:
                  "0 4px 32px -8px oklch(0.28 0.13 15 / 0.12), inset 0 0 0 1px oklch(0.74 0.16 88 / 0.25)",
              }}
            >
              {/* Decorative corner element */}
              <div
                className="absolute top-0 left-0 w-16 h-16 rounded-tl-2xl overflow-hidden"
                aria-hidden="true"
              >
                <div
                  className="w-full h-full"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.74 0.16 88 / 0.3), transparent)",
                  }}
                />
              </div>

              <blockquote className="relative">
                <span
                  className="absolute -top-4 -left-2 text-6xl font-playfair leading-none"
                  style={{ color: "oklch(0.74 0.16 88 / 0.3)" }}
                  aria-hidden="true"
                >
                  "
                </span>
                <p className="text-lg md:text-xl leading-relaxed text-foreground/80 pl-6 pt-2 font-medium">
                  Virendra Sweet Corner is a trusted sweet shop in Tundla known
                  for fresh, hygienic and high-quality traditional sweets,
                  snacks and dairy products made with{" "}
                  <strong className="text-maroon">pure ingredients</strong> and{" "}
                  <strong className="text-maroon">authentic recipes</strong>.
                </p>
              </blockquote>

              <div className="mt-6 pt-5 border-t border-gold/20 flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.28 0.13 15), oklch(0.62 0.22 52))",
                  }}
                >
                  <Heart className="w-5 h-5 text-cream" />
                </div>
                <div>
                  <p className="font-semibold text-maroon font-playfair">
                    Virendra Sweet Corner
                  </p>
                  <p className="text-sm text-foreground/60">
                    Tundla, Firozabad, U.P.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Highlights */}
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
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  variants={fadeUp}
                  transition={{ duration: 0.55 }}
                  className="flex items-start gap-4 group"
                >
                  <div
                    className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.62 0.22 52 / 0.15), oklch(0.74 0.16 88 / 0.1))",
                      boxShadow: "0 2px 12px oklch(0.62 0.22 52 / 0.15)",
                    }}
                  >
                    <Icon className="w-6 h-6 text-saffron" />
                  </div>
                  <div>
                    <h3 className="font-playfair text-lg font-semibold text-maroon mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-foreground/70 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
