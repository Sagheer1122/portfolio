import { motion } from "framer-motion";
import {
  Mail,
  Linkedin,
  MapPin,
  Send,
  Github,
  Instagram,
  Facebook,
  Loader2,
  User,
  MessageSquare,
  Sparkles,
  Clock,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import { useState, useRef } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import emailjs from "@emailjs/browser";
import { WhatsAppIcon } from "@/components/portfolio/FloatingSocials";

// EmailJS configuration
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_TEMPLATE_ID";
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_PUBLIC_KEY";

const topics = [
  "Full-Stack Web App",
  "Frontend / React",
  "Ruby on Rails",
  "Freelance Work",
  "General Inquiry",
];

const ContactForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("Full-Stack Web App");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const fullMessage = `[Interest: ${selectedTopic}]\n\n${message}`;

      // 1. Save to Supabase (non-blocking)
      try {
        const { error: dbError } = await supabase
          .from("contact_submissions")
          .insert({ name, email, message: fullMessage });
        if (dbError) {
          console.warn("Supabase error:", dbError);
        }
      } catch (err) {
        console.error("Failed to save to database, continuing with email.", err);
      }

      // 2. Send email notification via EmailJS
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: name,
          from_email: email,
          message: fullMessage,
          to_name: "Sagheer Ahmad",
        },
        {
          publicKey: EMAILJS_PUBLIC_KEY,
        }
      );

      toast.success("Message sent successfully! I'll reply soon.");
      setSubmitted(true);
      setName("");
      setEmail("");
      setMessage("");
    } catch (err: any) {
      console.error("EmailJS Error:", err);
      const errorMessage = err?.text || err?.message || "Something went wrong";
      toast.error(`Email error: ${errorMessage}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="relative rounded-3xl border border-border bg-card/95 p-6 sm:p-9 shadow-2xl backdrop-blur-xl overflow-hidden"
    >
      {/* Subtle decorative glow */}
      <div className="absolute -right-20 -top-20 w-64 h-64 rounded-full bg-primary/10 blur-3xl pointer-events-none" />

      {/* Header inside Form Card */}
      <div className="flex items-center justify-between pb-6 mb-6 border-b border-border/70">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/80 border border-border/60 text-xs font-mono text-primary font-medium mb-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Available for Freelance & Full-Time</span>
          </div>
          <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Send a <span className="text-primary italic">Message</span>.
          </h3>
        </div>
        <div className="hidden sm:flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
          <Clock className="w-3.5 h-3.5 text-primary" />
          <span>~2-4h reply</span>
        </div>
      </div>

      {submitted ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="py-12 flex flex-col items-center justify-center text-center space-y-4"
        >
          <div className="w-16 h-16 rounded-full bg-primary/15 border border-primary/40 flex items-center justify-center text-primary">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h4 className="font-display text-2xl font-bold text-foreground">
            Thank you! Message Received.
          </h4>
          <p className="text-muted-foreground text-sm max-w-md">
            I have received your message and will review your requirements. I'll get back to you directly at your email shortly.
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="mt-4 px-6 py-2.5 rounded-full border border-border hover:bg-secondary text-xs font-mono uppercase tracking-widest transition-colors"
          >
            Send another message
          </button>
        </motion.div>
      ) : (
        <form onSubmit={submit} className="space-y-5">
          {/* Project Topic Selector */}
          <div>
            <label className="block font-mono text-xs uppercase tracking-wider text-muted-foreground mb-2.5">
              Project Interest / Topic
            </label>
            <div className="flex flex-wrap gap-2">
              {topics.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setSelectedTopic(topic)}
                  className={`px-3 py-1.5 rounded-xl font-mono text-[11px] transition-all ${
                    selectedTopic === topic
                      ? "bg-primary text-primary-foreground font-semibold shadow-sm"
                      : "bg-secondary/70 text-muted-foreground hover:text-foreground border border-border/60 hover:border-primary/40"
                  }`}
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>

          {/* Name & Email Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-xs uppercase tracking-wider text-muted-foreground mb-2">
                Your Name
              </label>
              <div className="relative flex items-center">
                <User className="w-4 h-4 text-muted-foreground absolute left-4 pointer-events-none" />
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. John Doe"
                  className="w-full bg-secondary/50 border border-border rounded-xl pl-11 pr-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-xs uppercase tracking-wider text-muted-foreground mb-2">
                Email Address
              </label>
              <div className="relative flex items-center">
                <Mail className="w-4 h-4 text-muted-foreground absolute left-4 pointer-events-none" />
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john@example.com"
                  className="w-full bg-secondary/50 border border-border rounded-xl pl-11 pr-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>
            </div>
          </div>

          {/* Message Field */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block font-mono text-xs uppercase tracking-wider text-muted-foreground">
                Your Message
              </label>
              <span className="font-mono text-[10px] text-muted-foreground">
                Detail your goals or questions
              </span>
            </div>
            <div className="relative">
              <MessageSquare className="w-4 h-4 text-muted-foreground absolute left-4 top-4 pointer-events-none" />
              <textarea
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your project, timeline, budget, or ideas…"
                rows={5}
                className="w-full bg-secondary/50 border border-border rounded-xl pl-11 pr-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none leading-relaxed"
              />
            </div>
          </div>

          {/* Submit Button & Security Guarantee */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full group inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl bg-primary text-primary-foreground font-mono text-xs uppercase tracking-widest hover:shadow-glow transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed shadow-md font-bold"
            >
              {loading ? (
                <>
                  <span>Sending message…</span>
                  <Loader2 className="w-4 h-4 animate-spin" />
                </>
              ) : (
                <>
                  <span>Send message now</span>
                  <Send className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </>
              )}
            </button>

            <div className="mt-4 flex items-center justify-center gap-2 font-mono text-[11px] text-muted-foreground">
              <ShieldCheck className="w-3.5 h-3.5 text-primary" />
              <span>Direct inbox delivery · Your information remains 100% private</span>
            </div>
          </div>
        </form>
      )}
    </motion.div>
  );
};

export const Contact = () => (
  <section id="contact" className="relative py-12 md:py-20 overflow-hidden">
    <div className="container">
      <div className="mb-8 sm:mb-10 md:mb-14">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground mb-3 sm:mb-4">
          (05) — Contact & Collaboration
        </p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-display font-black leading-[0.95] tracking-tight text-4xl sm:text-6xl md:text-7xl lg:text-8xl"
        >
          Let's Work <span className="italic text-primary">Together</span>.
        </motion.h2>
      </div>

      {/* Main 2-Column Responsive Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Contact Information & Direct Channels (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <p className="text-muted-foreground text-sm sm:text-base md:text-lg leading-relaxed mb-6">
            Have an upcoming project, a remote full-time opening, or want to discuss full-stack web solutions? Reach out directly via email, LinkedIn, or WhatsApp.
          </p>

          <div className="space-y-3">
            {/* Email Card */}
            <a
              href="mailto:sagheernoor007@gmail.com"
              className="group flex items-center justify-between p-4 sm:p-5 rounded-2xl bg-card border border-border hover:border-primary/60 transition-all hover:translate-x-1 shadow-sm overflow-hidden"
            >
              <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    Direct Email
                  </p>
                  <p className="font-display text-sm sm:text-base font-bold text-foreground group-hover:text-primary transition-colors truncate">
                    sagheernoor007@gmail.com
                  </p>
                </div>
              </div>
              <Send className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-all group-hover:translate-x-0.5 shrink-0 ml-2" />
            </a>

            {/* LinkedIn Card */}
            <a
              href="https://www.linkedin.com/in/sagheer-ahmad-96a833250"
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between p-4 sm:p-5 rounded-2xl bg-card border border-border hover:border-primary/60 transition-all hover:translate-x-1 shadow-sm overflow-hidden"
            >
              <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                  <Linkedin className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    LinkedIn Network
                  </p>
                  <p className="font-display text-sm sm:text-base font-bold text-foreground group-hover:text-primary transition-colors truncate">
                    /in/sagheer-ahmad
                  </p>
                </div>
              </div>
              <Linkedin className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-all shrink-0 ml-2" />
            </a>

            {/* GitHub Card */}
            <a
              href="https://github.com/Sagheer1122"
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between p-4 sm:p-5 rounded-2xl bg-card border border-border hover:border-primary/60 transition-all hover:translate-x-1 shadow-sm overflow-hidden"
            >
              <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                  <Github className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    Code Repositories
                  </p>
                  <p className="font-display text-sm sm:text-base font-bold text-foreground group-hover:text-primary transition-colors truncate">
                    @Sagheer1122
                  </p>
                </div>
              </div>
              <Github className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-all shrink-0 ml-2" />
            </a>

            {/* WhatsApp Quick Action Card */}
            <a
              href="https://wa.me/923244493817"
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between p-4 sm:p-5 rounded-2xl bg-card border border-border hover:border-[#25D366]/60 transition-all hover:translate-x-1 shadow-sm overflow-hidden"
            >
              <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#25D366]/10 border border-[#25D366]/20 flex items-center justify-center text-[#25D366] shrink-0">
                  <WhatsAppIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    Instant Chat
                  </p>
                  <p className="font-display text-sm sm:text-base font-bold text-foreground group-hover:text-[#25D366] transition-colors truncate">
                    WhatsApp (+92 324 4493817)
                  </p>
                </div>
              </div>
              <span className="font-mono text-[10px] uppercase px-2 py-0.5 rounded-full bg-[#25D366]/15 text-[#25D366] font-semibold shrink-0 ml-2">
                Online
              </span>
            </a>

            {/* Location Card */}
            <div className="flex items-center gap-3 sm:gap-4 p-4 sm:p-5 rounded-2xl bg-card border border-border shadow-sm overflow-hidden">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  Location & Timezone
                </p>
                <p className="font-display text-sm sm:text-base font-bold text-foreground truncate">
                  Lahore, Pakistan · PKT (UTC+5)
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Glassmorphism Contact Form (7 cols) */}
        <div className="lg:col-span-7 w-full">
          <ContactForm />
        </div>
      </div>
    </div>
  </section>
);

export const Footer = () => (
  <footer className="container py-8 sm:py-10 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-muted-foreground uppercase tracking-widest">
    <p>© {new Date().getFullYear()} Sagheer Ahmad</p>
    <div className="flex items-center gap-5">
      <a
        href="https://www.linkedin.com/in/sagheer-ahmad-96a833250"
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn"
        className="hover:text-primary transition-colors"
      >
        <Linkedin className="w-5 h-5" />
      </a>
      <a
        href="https://github.com/Sagheer1122"
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub"
        className="hover:text-primary transition-colors"
      >
        <Github className="w-5 h-5" />
      </a>
      <a
        href="https://www.instagram.com/mian_sagheer_007?igsh=NnlqMWF2MTV3dDBp"
        target="_blank"
        rel="noreferrer"
        aria-label="Instagram"
        className="hover:text-primary transition-colors"
      >
        <Instagram className="w-5 h-5" />
      </a>
      <a
        href="https://wa.me/923244493817"
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
        className="hover:text-[#25D366] transition-colors"
      >
        <WhatsAppIcon className="w-5 h-5" />
      </a>
      <a
        href="https://www.facebook.com/share/1DVTEBVTrG/?mibextid=wwXIfr"
        target="_blank"
        rel="noreferrer"
        aria-label="Facebook"
        className="hover:text-primary transition-colors"
      >
        <Facebook className="w-5 h-5" />
      </a>
    </div>
  </footer>
);

