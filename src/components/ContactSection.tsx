import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Github, Linkedin, Mail, Copy, Check, Send, Phone } from "lucide-react";
import confetti from "canvas-confetti";
import { ultraSmoothEase, transitionFluidSpring } from "@/lib/animations";

const socials = [
  { icon: Github, label: "GitHub", href: "https://github.com/SalmanKhanPK211" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/salman-khan-a196773aa" },
  { icon: Phone, label: "WhatsApp", href: "https://wa.me/923137700673" },
];

const emailAddress = "salmankhan.pk211@gmail.com";

const ContactSection = () => {
  const shouldReduceMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);

    try {
      confetti({
        particleCount: 45,
        spread: 65,
        origin: { y: 0.8 },
        colors: ["#0070F3", "#0084FF", "#38BDF8", "#F2C811"],
      });
    } catch {}

    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("https://formspree.io/f/xzdkpjla", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });
      if (res.ok) {
        setStatus("sent");
        setFormState({ name: "", email: "", message: "" });
        try {
          confetti({
            particleCount: 70,
            spread: 80,
            origin: { y: 0.7 },
            colors: ["#0070F3", "#0084FF", "#38BDF8"],
          });
        } catch {}
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#07132B] text-white relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] rounded-full bg-blue-600/15 blur-[150px]" />
        <div className="absolute bottom-0 left-10 w-[400px] h-[400px] rounded-full bg-sky-500/10 blur-[130px]" />
      </div>

      <div className="container mx-auto px-4 md:px-8 lg:px-12 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: ultraSmoothEase }}
            className="inline-flex items-center gap-2 text-sm font-bold text-sky-400 tracking-wide uppercase mb-3"
          >
            <span className="w-5 h-[2px] bg-sky-400" />
            <span>Get In Touch</span>
            <span className="w-5 h-[2px] bg-sky-400" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: 0.1, ease: ultraSmoothEase }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight"
          >
            Let's Talk About Your Next <br className="hidden sm:block" />
            <span className="text-[#0084FF]">Data Project</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.2, ease: ultraSmoothEase }}
            className="text-slate-400 text-sm sm:text-base mt-4"
          >
            Have messy data to clean, need an executive Power BI dashboard, or want to turn numbers into decisions? I'm ready to help.
          </motion.p>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-12 gap-10 max-w-5xl mx-auto items-start">
          {/* Left Column: Direct Info & Copy Email */}
          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, x: -40, filter: "blur(6px)" }
            }
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: ultraSmoothEase }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md space-y-4">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                Direct Contact
              </span>

              {/* Email Copy Box */}
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-900/80 border border-slate-700/80">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="p-2 rounded-lg bg-blue-500/10 text-sky-400 shrink-0">
                    <Mail size={18} />
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-slate-200 truncate select-all">
                    {emailAddress}
                  </span>
                </div>

                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                  transition={transitionFluidSpring}
                  onClick={handleCopyEmail}
                  className="p-2 rounded-lg bg-white/10 hover:bg-blue-600 text-white transition-colors duration-200 shrink-0 ml-2 cursor-pointer"
                  title="Copy email to clipboard"
                  aria-label="Copy email"
                >
                  {copied ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
                </motion.button>
              </div>

              {copied && (
                <motion.div
                  initial={{ opacity: 0, y: -6, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  className="text-xs font-medium text-emerald-400 flex items-center gap-1.5"
                >
                  <Check size={14} /> Email copied to clipboard!
                </motion.div>
              )}
            </div>

            {/* Social Links */}
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md space-y-4">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                Connect Online
              </span>

              <div className="flex flex-wrap gap-3">
                {socials.map((social) => {
                  const Icon = social.icon;
                  return (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.06, y: -2 }}
                      whileTap={{ scale: 0.96 }}
                      transition={transitionFluidSpring}
                      className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700/80 hover:border-sky-400/60 hover:shadow-[0_0_18px_rgba(0,132,255,0.35)] text-slate-200 text-xs font-semibold transition-all duration-300 cursor-pointer"
                    >
                      <Icon size={16} className="text-sky-400" />
                      <span>{social.label}</span>
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, x: 40, filter: "blur(6px)" }
            }
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1, ease: ultraSmoothEase }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md space-y-5 shadow-2xl"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/70 border border-slate-700/80 focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20 text-white placeholder-slate-500 text-sm outline-none transition-all duration-300"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-2">
                    Your Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/70 border border-slate-700/80 focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20 text-white placeholder-slate-500 text-sm outline-none transition-all duration-300"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-2">
                  Message
                </label>
                <textarea
                  required
                  rows={4}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="Tell me about your dataset, dashboard requirements, or project scope..."
                  className="w-full px-4 py-3 rounded-xl bg-slate-900/70 border border-slate-700/80 focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20 text-white placeholder-slate-500 text-sm outline-none transition-all duration-300 resize-none"
                />
              </div>

              <motion.button
                type="submit"
                disabled={status === "sending"}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={transitionFluidSpring}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-semibold text-white bg-[#0070F3] hover:bg-[#0084FF] shadow-[0_4px_20px_rgba(0,112,243,0.4)] hover:shadow-[0_0_35px_rgba(0,132,255,0.65)] disabled:opacity-60 transition-all duration-300 cursor-pointer"
              >
                {status === "sending" ? (
                  <span>Sending Message...</span>
                ) : status === "sent" ? (
                  <span className="flex items-center gap-2">
                    <Check size={16} /> Message Sent Successfully!
                  </span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={15} />
                  </>
                )}
              </motion.button>

              {status === "error" && (
                <p className="text-xs text-rose-400 text-center">
                  Could not send message. Please contact via WhatsApp or email directly.
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
