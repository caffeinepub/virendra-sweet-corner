import { ShoppingBag } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

interface Product {
  name: string;
  image: string;
  description: string;
  price: string;
  category: "Sweets" | "Namkeen & Snacks" | "Dairy Products";
}

const products: Product[] = [
  // Sweets
  {
    name: "Kaju Katli",
    image: "/assets/generated/kaju-katli.dim_400x300.jpg",
    description:
      "Premium cashew fudge with silver varak, melt-in-mouth texture",
    price: "₹800/kg",
    category: "Sweets",
  },
  {
    name: "Motichoor Laddu",
    image: "/assets/generated/motichoor-laddu.dim_400x300.jpg",
    description: "Soft, aromatic laddus made from fine besan pearls",
    price: "₹400/kg",
    category: "Sweets",
  },
  {
    name: "Gulab Jamun",
    image: "/assets/generated/gulab-jamun.dim_400x300.jpg",
    description: "Soft khoya balls soaked in rose-flavored sugar syrup",
    price: "₹300/kg",
    category: "Sweets",
  },
  {
    name: "Rasgulla",
    image: "/assets/generated/rasgulla.dim_400x300.jpg",
    description: "Spongy chenna balls in light sugar syrup",
    price: "₹280/kg",
    category: "Sweets",
  },
  {
    name: "Peda",
    image: "/assets/generated/peda.dim_400x300.jpg",
    description: "Rich milk fudge garnished with pistachios and saffron",
    price: "₹500/kg",
    category: "Sweets",
  },
  {
    name: "Assorted Barfi",
    image: "/assets/generated/assorted-barfi.dim_400x300.jpg",
    description: "Colorful milk fudge in coconut, rose and pistachio flavors",
    price: "₹450/kg",
    category: "Sweets",
  },
  // Namkeen & Snacks
  {
    name: "Samosa",
    image: "/assets/generated/samosa.dim_400x300.jpg",
    description: "Crispy golden pastry stuffed with spiced potato filling",
    price: "₹15/piece",
    category: "Namkeen & Snacks",
  },
  {
    name: "Kachori",
    image: "/assets/generated/kachori.dim_400x300.jpg",
    description: "Flaky, puffed pastry with spiced lentil filling",
    price: "₹12/piece",
    category: "Namkeen & Snacks",
  },
  {
    name: "Bhujia",
    image: "/assets/generated/bhujia.dim_400x300.jpg",
    description: "Fine crispy sev made from besan and special spices",
    price: "₹200/kg",
    category: "Namkeen & Snacks",
  },
  {
    name: "Mixture",
    image: "/assets/generated/mixture.dim_400x300.jpg",
    description: "Crunchy mix of sev, peanuts, fried gram and spices",
    price: "₹220/kg",
    category: "Namkeen & Snacks",
  },
  {
    name: "Mathri",
    image: "/assets/generated/mathri.dim_400x300.jpg",
    description: "Flaky, salted crackers perfect with tea",
    price: "₹300/kg",
    category: "Namkeen & Snacks",
  },
  // Dairy Products
  {
    name: "Fresh Milk",
    image: "/assets/generated/fresh-milk.dim_400x300.jpg",
    description: "Pure, fresh cow/buffalo milk delivered daily",
    price: "₹60/litre",
    category: "Dairy Products",
  },
  {
    name: "Paneer",
    image: "/assets/generated/paneer.dim_400x300.jpg",
    description: "Soft, fresh cottage cheese made from pure milk",
    price: "₹350/kg",
    category: "Dairy Products",
  },
  {
    name: "Curd (Dahi)",
    image: "/assets/generated/dahi.dim_400x300.jpg",
    description: "Thick, creamy curd set in traditional clay pots",
    price: "₹80/kg",
    category: "Dairy Products",
  },
  {
    name: "Desi Ghee",
    image: "/assets/generated/desi-ghee.dim_400x300.jpg",
    description: "Pure clarified butter made from desi cow milk",
    price: "₹600/kg",
    category: "Dairy Products",
  },
  {
    name: "Lassi",
    image: "/assets/generated/lassi.dim_400x300.jpg",
    description: "Refreshing sweet or salted yogurt drink",
    price: "₹50/glass",
    category: "Dairy Products",
  },
];

type FilterCategory = "All" | "Sweets" | "Namkeen & Snacks" | "Dairy Products";

const categories: FilterCategory[] = [
  "All",
  "Sweets",
  "Namkeen & Snacks",
  "Dairy Products",
];

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function ProductsSection() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("All");

  const filtered =
    activeCategory === "All"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <section
      id="products"
      className="py-20 md:py-28 relative overflow-hidden"
      style={{ background: "oklch(0.97 0.025 88)" }}
      aria-labelledby="products-heading"
    >
      {/* Section bg texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 10% 20%, oklch(0.62 0.22 52 / 0.04) 0%, transparent 40%), radial-gradient(circle at 90% 80%, oklch(0.74 0.16 88 / 0.06) 0%, transparent 40%)",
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
          className="text-center mb-12"
        >
          <motion.p
            variants={cardVariants}
            transition={{ duration: 0.5 }}
            className="text-saffron text-sm font-semibold tracking-widest uppercase mb-2"
          >
            Fresh Every Day
          </motion.p>
          <motion.h2
            variants={cardVariants}
            transition={{ duration: 0.6 }}
            id="products-heading"
            className="font-playfair text-4xl md:text-5xl font-bold text-maroon mb-3"
          >
            Our Products
          </motion.h2>
          <motion.div
            variants={cardVariants}
            transition={{ duration: 0.5 }}
            className="ornament-divider max-w-xs mx-auto mb-8"
            aria-hidden="true"
          >
            <span className="text-gold text-xl">✦</span>
          </motion.div>

          {/* Category Filter Tabs */}
          <motion.div
            variants={cardVariants}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-2"
            role="tablist"
            aria-label="Product categories"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                aria-controls="products-grid"
                onClick={() => setActiveCategory(cat)}
                className={`relative px-5 py-2.5 text-sm font-medium rounded-full transition-all duration-200 ${
                  activeCategory === cat
                    ? "text-cream shadow-md"
                    : "text-maroon border border-gold/30 hover:border-gold/60 hover:bg-gold/10 bg-cream"
                }`}
                style={
                  activeCategory === cat
                    ? {
                        background:
                          "linear-gradient(135deg, oklch(0.28 0.13 15), oklch(0.62 0.22 52))",
                      }
                    : {}
                }
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </motion.div>

        {/* Products Grid */}
        <motion.div
          id="products-grid"
          role="tabpanel"
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((product, i) => (
              <motion.article
                key={product.name}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
                className="group bg-card rounded-2xl overflow-hidden card-shine transition-all duration-300 hover:-translate-y-1"
                style={{
                  boxShadow: "0 2px 16px 0 oklch(0.28 0.13 15 / 0.08)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow =
                    "0 8px 32px -4px oklch(0.28 0.13 15 / 0.18)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow =
                    "0 2px 16px 0 oklch(0.28 0.13 15 / 0.08)";
                }}
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={product.image}
                    alt={`${product.name} - ${product.description}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  {/* Category badge */}
                  <div
                    className="absolute top-3 left-3 px-2.5 py-1 text-xs font-semibold text-cream rounded-full"
                    style={{
                      background: "oklch(0.28 0.13 15 / 0.85)",
                      backdropFilter: "blur(4px)",
                    }}
                  >
                    {product.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-playfair text-xl font-bold text-maroon mb-1.5">
                    {product.name}
                  </h3>
                  <p className="text-sm text-foreground/65 mb-4 leading-relaxed">
                    {product.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <span
                      className="text-lg font-bold"
                      style={{ color: "oklch(0.60 0.15 80)" }}
                    >
                      {product.price}
                    </span>
                    <a
                      href={`https://wa.me/91XXXXXXXXXX?text=${encodeURIComponent(`Hi, I'd like to order ${product.name} (${product.price}). Please confirm availability.`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-cream rounded-full transition-all duration-200 hover:scale-105 hover:shadow-md"
                      style={{
                        background:
                          "linear-gradient(135deg, oklch(0.62 0.22 52), oklch(0.72 0.20 55))",
                      }}
                      aria-label={`Order ${product.name} on WhatsApp`}
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      Order Now
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
