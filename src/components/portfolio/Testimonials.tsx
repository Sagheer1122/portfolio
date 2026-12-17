import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "Very good work Sagheer Ahmad. And thank you so much for supporting us in creating a positive impact on the society.",
    name: "Abdullah S.",
    role: "Founder, Falah e Ummah Foundation",
  },
];

export const Testimonials = () => (
  <section id="testimonials" className="container py-10 md:py-16">
    <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
      (05) — Testimonials
    </p>
    <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-black leading-[0.95] mb-10">
      What clients <span className="italic text-primary">say</span>.
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {testimonials.map((t, i) => (
        <motion.figure
          key={t.name}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: i * 0.1 }}
          className="rounded-2xl sm:rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-sm"
        >
          <Quote className="w-6 h-6 text-primary mb-4" />
          <blockquote className="text-base md:text-lg leading-relaxed text-foreground">
            “{t.quote}”
          </blockquote>
          <figcaption className="mt-6">
            <div className="font-display font-bold text-foreground">{t.name}</div>
            <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mt-1">
              {t.role}
            </div>
          </figcaption>
        </motion.figure>
      ))}
    </div>
  </section>
);
