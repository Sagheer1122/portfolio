import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Github,
  Linkedin,
  Instagram,
  Facebook,
  Share2,
  X,
} from "lucide-react";

export const WhatsAppIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg
    className={className}
    fill="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const socialLinks = [
  {
    name: "WhatsApp",
    icon: WhatsAppIcon,
    href: "https://wa.me/923244493817",
    color: "hover:text-[#25D366]",
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    href: "https://www.linkedin.com/in/sagheer-ahmad-96a833250",
    color: "hover:text-[#0a66c2]",
  },
  {
    name: "GitHub",
    icon: Github,
    href: "https://github.com/Sagheer1122",
    color: "hover:text-foreground",
  },
  {
    name: "Instagram",
    icon: Instagram,
    href: "https://www.instagram.com/mian_sagheer_007?igsh=NnlqMWF2MTV3dDBp",
    color: "hover:text-[#e4405f]",
  },
  {
    name: "Facebook",
    icon: Facebook,
    href: "https://www.facebook.com/share/1DVTEBVTrG/?mibextid=wwXIfr",
    color: "hover:text-[#1877f2]",
  },
];

export const FloatingSocials = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  // Close mobile menu when clicking outside / pressing Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      {/* ================= DESKTOP FLOATING DOCK (Right side) ================= */}
      <motion.aside
        aria-label="Social media links"
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="fixed right-6 bottom-8 z-40 hidden md:flex flex-col items-center gap-3"
      >
        <div className="flex flex-col items-center gap-1.5 p-1.5 rounded-full bg-card/85 backdrop-blur-xl border border-border/80 shadow-2xl shadow-black/50">
          {socialLinks.map((item, index) => {
            const Icon = item.icon;
            const isHovered = hoveredIdx === index;

            return (
              <div key={item.name} className="relative flex items-center">
                {/* Tooltip on left */}
                <AnimatePresence>
                  {isHovered && (
                    <motion.span
                      initial={{ opacity: 0, x: 6, scale: 0.95 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{ opacity: 0, x: 6, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="pointer-events-none absolute right-full mr-3 px-2.5 py-1 rounded-md bg-card/95 backdrop-blur-md border border-border text-foreground font-mono text-[10px] uppercase tracking-wider whitespace-nowrap shadow-xl z-50 flex items-center gap-1.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {item.name}
                    </motion.span>
                  )}
                </AnimatePresence>

                <motion.a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  onMouseEnter={() => setHoveredIdx(index)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.92 }}
                  className={`relative p-3 rounded-full text-muted-foreground transition-colors duration-300 hover:bg-secondary/80 ${item.color}`}
                >
                  <Icon className="w-4 h-4" />
                </motion.a>
              </div>
            );
          })}
        </div>

        {/* Subtle vertical aesthetic line connecting downward */}
        <div className="w-[1px] h-8 bg-gradient-to-b from-border to-transparent" />
      </motion.aside>

      {/* ================= MOBILE FLOATING ACTION MENU (Bottom-Right) ================= */}
      <div className="fixed right-5 bottom-6 z-40 md:hidden flex flex-col items-end gap-3">
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: 15, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.85 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="flex flex-col items-end gap-2 p-2 rounded-2xl bg-card/95 backdrop-blur-xl border border-border shadow-2xl"
            >
              {socialLinks.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.04 }}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-3 px-3 py-2 rounded-xl text-muted-foreground hover:bg-secondary/70 transition-colors w-full"
                  >
                    <span className="font-mono text-xs uppercase tracking-wider text-foreground">
                      {item.name}
                    </span>
                    <div className={`p-1.5 rounded-lg bg-secondary ${item.color}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                  </motion.a>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Floating Trigger Button */}
        <motion.button
          onClick={() => setMobileOpen((prev) => !prev)}
          whileTap={{ scale: 0.9 }}
          aria-label={mobileOpen ? "Close social links" : "Open social links"}
          className="relative group p-3.5 rounded-full bg-card/90 backdrop-blur-xl border border-border text-foreground shadow-2xl hover:border-primary transition-all flex items-center justify-center focus:outline-none"
        >
          {/* Subtle glow indicator */}
          <span className="absolute -inset-0.5 rounded-full bg-gradient-lime opacity-30 blur-sm group-hover:opacity-60 transition-opacity" />
          <span className="relative z-10 text-primary">
            {mobileOpen ? <X className="w-5 h-5" /> : <Share2 className="w-5 h-5" />}
          </span>
        </motion.button>
      </div>
    </>
  );
};
