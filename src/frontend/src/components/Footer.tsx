import { Candy, Facebook, Instagram, Youtube } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Products", href: "#products" },
  { label: "Special Orders", href: "#special-orders" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  {
    icon: Facebook,
    label: "Facebook",
    href: "#",
  },
  {
    icon: Instagram,
    label: "Instagram",
    href: "#",
  },
  {
    icon: Youtube,
    label: "YouTube",
    href: "#",
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      className="relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.16 0.10 12) 0%, oklch(0.22 0.12 14) 100%)",
      }}
      aria-label="Site footer"
    >
      {/* Decorative top line */}
      <div
        className="h-0.5 w-full"
        style={{
          background:
            "linear-gradient(to right, transparent, oklch(0.74 0.16 88), oklch(0.62 0.22 52), oklch(0.74 0.16 88), transparent)",
        }}
        aria-hidden="true"
      />

      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l3.09 9.51h10l-8.09 5.88 3.09 9.51L30 19.02l-8.09 5.88 3.09-9.51-8.09-5.88h10z' fill='%23D4AF37'/%3E%3C/svg%3E")`,
          backgroundSize: "60px 60px",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand Column */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.28 0.13 15), oklch(0.62 0.22 52))",
                  border: "2px solid oklch(0.74 0.16 88 / 0.3)",
                }}
              >
                <Candy className="w-5 h-5 text-cream" />
              </div>
              <div>
                <p className="font-playfair text-base font-bold text-cream leading-tight">
                  Virendra Sweet Corner
                </p>
              </div>
            </div>

            <p className="text-sm text-cream/60 leading-relaxed max-w-xs">
              Traditional Indian sweets, namkeen and dairy products — fresh
              daily in Tundla, Firozabad, Uttar Pradesh.
            </p>

            <p className="font-playfair text-sm italic text-gold/70">
              "Pure Taste, Freshness &amp; Tradition"
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-2.5 mt-1">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={`Follow us on ${social.label}`}
                    className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                    style={{
                      background: "oklch(1 0 0 / 0.08)",
                      border: "1px solid oklch(0.74 0.16 88 / 0.2)",
                    }}
                  >
                    <Icon className="w-4 h-4 text-cream/70" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-playfair text-sm font-semibold text-gold mb-4 tracking-wide uppercase">
              Quick Links
            </h3>
            <nav aria-label="Footer navigation">
              <ul className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(link.href);
                      }}
                      className="text-sm text-cream/60 hover:text-gold transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-playfair text-sm font-semibold text-gold mb-4 tracking-wide uppercase">
              Contact
            </h3>
            <address className="not-italic flex flex-col gap-3">
              <p className="text-sm text-cream/60">
                Tundla, Firozabad,
                <br />
                Uttar Pradesh, India
              </p>
              <p className="text-sm text-cream/60">
                <span className="font-medium text-cream/80">Hours:</span>
                <br />
                8:00 AM – 10:00 PM (Daily)
              </p>
              <p className="text-sm text-cream/40 italic">Phone: Coming Soon</p>
            </address>

            <div className="mt-4">
              <a
                href="https://wa.me/91XXXXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#25D366] hover:text-[#4BDF82] transition-colors"
                aria-label="Order on WhatsApp"
              >
                <WhatsAppIcon className="w-4 h-4" />
                WhatsApp Order
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-12 pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream/40"
          style={{ borderColor: "oklch(0.74 0.16 88 / 0.15)" }}
        >
          <p>&copy; {year} Virendra Sweet Corner. All rights reserved.</p>
          <p>
            Built with{" "}
            <span className="text-gold/70" aria-label="love">
              ♥
            </span>{" "}
            using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold/70 transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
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
