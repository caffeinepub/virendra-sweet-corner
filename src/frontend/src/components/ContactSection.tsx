import { Clock, Loader2, MapPin, Phone, Send } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useActor } from "../hooks/useActor";

interface FormState {
  name: string;
  phone: string;
  message: string;
}

export default function ContactSection() {
  const { actor } = useActor();
  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.message.trim()) {
      toast.error("Please fill in all fields.");
      return;
    }
    setSubmitting(true);
    try {
      if (!actor) {
        toast.error("Unable to connect. Please try again.");
        return;
      }
      await actor.submitMessage(
        form.name.trim(),
        form.phone.trim(),
        form.message.trim(),
      );
      toast.success(
        "Message sent! We'll contact you soon on WhatsApp or phone.",
      );
      setForm({ name: "", phone: "", message: "" });
    } catch {
      toast.error(
        "Failed to send message. Please try again or call us directly.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-28 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(to bottom, oklch(0.96 0.03 88), oklch(0.97 0.025 88))",
      }}
      aria-labelledby="contact-heading"
    >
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
            Get in Touch
          </p>
          <h2
            id="contact-heading"
            className="font-playfair text-4xl md:text-5xl font-bold text-maroon mb-3"
          >
            Contact Us
          </h2>
          <div className="ornament-divider max-w-xs mx-auto" aria-hidden="true">
            <span className="text-gold text-xl">✦</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="flex flex-col gap-6"
          >
            {/* Shop Info Card */}
            <div
              className="p-6 rounded-2xl"
              style={{
                background: "oklch(0.99 0.01 90)",
                boxShadow:
                  "0 2px 20px 0 oklch(0.28 0.13 15 / 0.07), inset 0 0 0 1px oklch(0.74 0.16 88 / 0.2)",
              }}
            >
              <h3 className="font-playfair text-xl font-bold text-maroon mb-4">
                Virendra Sweet Corner
              </h3>

              <ul className="flex flex-col gap-4">
                <li className="flex items-start gap-3">
                  <div
                    className="flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center mt-0.5"
                    style={{
                      background: "oklch(0.62 0.22 52 / 0.12)",
                    }}
                  >
                    <MapPin className="w-4 h-4 text-saffron" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground/70 uppercase tracking-wide mb-0.5">
                      Address
                    </p>
                    <p className="text-foreground">
                      Tundla, Firozabad,
                      <br />
                      Uttar Pradesh, India
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div
                    className="flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center"
                    style={{ background: "oklch(0.62 0.22 52 / 0.12)" }}
                  >
                    <Clock className="w-4 h-4 text-saffron" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground/70 uppercase tracking-wide mb-0.5">
                      Business Hours
                    </p>
                    <p className="text-foreground">8:00 AM – 10:00 PM</p>
                    <p className="text-sm text-foreground/60">
                      Monday – Sunday
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div
                    className="flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center"
                    style={{ background: "oklch(0.62 0.22 52 / 0.12)" }}
                  >
                    <Phone className="w-4 h-4 text-saffron" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground/70 uppercase tracking-wide mb-0.5">
                      Phone
                    </p>
                    <p className="text-foreground/50 italic">Coming Soon</p>
                  </div>
                </li>
              </ul>

              <div className="mt-5 pt-5 border-t border-gold/20">
                <a
                  href="https://wa.me/91XXXXXXXXXX"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-cream rounded-full bg-[#25D366] hover:bg-[#1EBE5A] transition-all duration-200 hover:scale-105"
                  aria-label="Chat with us on WhatsApp"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            {/* Map Placeholder */}
            <div
              className="relative rounded-2xl overflow-hidden flex items-center justify-center h-52 group"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.92 0.03 85), oklch(0.94 0.025 88))",
                border: "1px solid oklch(0.74 0.16 88 / 0.25)",
              }}
              role="img"
              aria-label="Google Maps placeholder for Virendra Sweet Corner location in Tundla, Firozabad"
            >
              <div className="text-center">
                <div
                  className="w-14 h-14 rounded-full mx-auto mb-3 flex items-center justify-center"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.28 0.13 15 / 0.1), oklch(0.62 0.22 52 / 0.1))",
                    border: "1px solid oklch(0.74 0.16 88 / 0.3)",
                  }}
                  aria-hidden="true"
                >
                  <MapPin className="w-7 h-7 text-maroon" />
                </div>
                <p className="font-semibold text-maroon text-sm font-playfair">
                  Find Us on Google Maps
                </p>
                <p className="text-xs text-foreground/50 mt-1">
                  Tundla, Firozabad, U.P.
                </p>
                <a
                  href="https://maps.google.com/?q=Tundla,Firozabad,UttarPradesh,India"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-3 text-xs font-semibold text-saffron hover:underline"
                  aria-label="Open Google Maps for Tundla, Firozabad"
                >
                  Open in Google Maps →
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65, ease: "easeOut" }}
          >
            <div
              className="p-7 rounded-2xl"
              style={{
                background: "oklch(0.99 0.01 90)",
                boxShadow:
                  "0 2px 20px 0 oklch(0.28 0.13 15 / 0.07), inset 0 0 0 1px oklch(0.74 0.16 88 / 0.2)",
              }}
            >
              <h3 className="font-playfair text-xl font-bold text-maroon mb-6">
                Send Us a Message
              </h3>

              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-4"
                noValidate
              >
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-foreground/70 mb-1.5"
                  >
                    Your Name{" "}
                    <span className="text-saffron" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    required
                    autoComplete="name"
                    placeholder="e.g. Ramesh Kumar"
                    className="w-full px-4 py-3 rounded-xl text-sm transition-all duration-200 outline-none focus:ring-2"
                    style={{
                      background: "oklch(0.97 0.025 88)",
                      border: "1px solid oklch(0.88 0.04 80)",
                      color: "oklch(0.18 0.10 12)",
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = "oklch(0.62 0.22 52)";
                      e.target.style.boxShadow =
                        "0 0 0 3px oklch(0.62 0.22 52 / 0.15)";
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = "oklch(0.88 0.04 80)";
                      e.target.style.boxShadow = "none";
                    }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-sm font-medium text-foreground/70 mb-1.5"
                  >
                    Phone Number{" "}
                    <span className="text-saffron" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    required
                    autoComplete="tel"
                    placeholder="e.g. 9876543210"
                    className="w-full px-4 py-3 rounded-xl text-sm transition-all duration-200 outline-none"
                    style={{
                      background: "oklch(0.97 0.025 88)",
                      border: "1px solid oklch(0.88 0.04 80)",
                      color: "oklch(0.18 0.10 12)",
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = "oklch(0.62 0.22 52)";
                      e.target.style.boxShadow =
                        "0 0 0 3px oklch(0.62 0.22 52 / 0.15)";
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = "oklch(0.88 0.04 80)";
                      e.target.style.boxShadow = "none";
                    }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-foreground/70 mb-1.5"
                  >
                    Message{" "}
                    <span className="text-saffron" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Tell us what you need — sweets, bulk orders, special requests..."
                    className="w-full px-4 py-3 rounded-xl text-sm transition-all duration-200 outline-none resize-none"
                    style={{
                      background: "oklch(0.97 0.025 88)",
                      border: "1px solid oklch(0.88 0.04 80)",
                      color: "oklch(0.18 0.10 12)",
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = "oklch(0.62 0.22 52)";
                      e.target.style.boxShadow =
                        "0 0 0 3px oklch(0.62 0.22 52 / 0.15)";
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = "oklch(0.88 0.04 80)";
                      e.target.style.boxShadow = "none";
                    }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-cream rounded-xl transition-all duration-200 hover:scale-[1.02] hover:shadow-md disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100 mt-1"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.28 0.13 15), oklch(0.62 0.22 52))",
                  }}
                  aria-label="Send your message"
                >
                  {submitting ? (
                    <>
                      <Loader2
                        className="w-4 h-4 animate-spin"
                        aria-hidden="true"
                      />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" aria-hidden="true" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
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
