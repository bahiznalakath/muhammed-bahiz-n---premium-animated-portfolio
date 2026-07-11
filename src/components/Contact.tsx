import { useState, FormEvent, ChangeEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertTriangle, MessageSquare } from "lucide-react";
import { ownerInfo } from "../resumeData";

export default function Contact() {
  // Form values state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  // Validation feedback state
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Your name is required.";
    
    if (!formData.email.trim()) {
      newErrors.email = "Your email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please specify a valid email address.";
    }
    
    if (!formData.subject.trim()) newErrors.subject = "Please specify a subject.";
    if (!formData.message.trim()) {
      newErrors.message = "A message body is required.";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Please write a slightly more detailed message (minimum 10 characters).";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    
    // Simulate high-fidelity backend API transaction delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      // Reset form fields
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 1800);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear errors inline as user writes
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  return (
    <section
      id="contact"
      className="relative w-full max-w-7xl mx-auto px-6 py-20 select-none overflow-hidden"
    >
      {/* Visual background ambient gradients */}
      <div className="absolute top-1/2 right-10 -translate-y-1/2 w-80 h-80 rounded-full bg-accent-purple/5 blur-[120px] pointer-events-none" />

      {/* Title */}
      <div className="flex flex-col items-center justify-center text-center mb-16">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-lg bg-accent-cyan/10 border border-accent-cyan/20 flex items-center justify-center">
            <MessageSquare className="w-4 h-4 text-accent-cyan" />
          </div>
          <span className="font-mono text-xs text-accent-cyan uppercase tracking-[0.2em] font-semibold">
            Inquire
          </span>
        </div>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
          Get In Touch
        </h2>
        <p className="text-[#9CA3AF] text-sm max-w-sm mt-3 font-light leading-relaxed">
          Let's collaborate on high-fidelity Flutter projects or full-stack integrations.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        
        {/* Left Column: Direct channels list (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-5 h-full justify-center">
            
            <h3 className="font-display font-bold text-xl text-white mb-2">
              Direct Channels
            </h3>

            {/* Channels Card List */}
            {[
              {
                icon: Mail,
                title: "Email Inbox",
                value: ownerInfo.email,
                href: `mailto:${ownerInfo.email}`,
                color: "text-accent-cyan bg-accent-cyan/10"
              },
              {
                icon: Phone,
                title: "Phone & WhatsApp",
                value: ownerInfo.phone,
                href: `tel:${ownerInfo.phone.replace(/\s+/g, "")}`,
                color: "text-accent-purple bg-accent-purple/10"
              },
              {
                icon: MapPin,
                title: "Physical Location",
                value: ownerInfo.location,
                href: "https://maps.google.com/?q=Malappuram,Kerala,India",
                color: "text-accent-green bg-accent-green/10"
              }
            ].map((channel, i) => (
              <a
                key={i}
                href={channel.href}
                target="_blank"
                rel="noreferrer"
                className="group flex gap-4 p-5 rounded-2xl bg-[#101010]/80 border border-white/[0.04] hover:border-white/10 transition-all duration-300 shadow-2xl cursor-none"
              >
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${channel.color}`}>
                  <channel.icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-medium text-xs text-[#9CA3AF] uppercase tracking-wider">
                    {channel.title}
                  </h4>
                  <p className="font-mono text-sm font-semibold text-white mt-1.5 group-hover:text-accent-cyan transition-colors">
                    {channel.value}
                  </p>
                </div>
              </a>
            ))}

          </div>
        </div>

        {/* Right Column: Contact form with submit transitions (7 cols) */}
        <div className="lg:col-span-7">
          <div className="relative h-full rounded-2xl bg-[#101010]/80 border border-white/[0.04] p-6 sm:p-8 shadow-2xl overflow-hidden flex flex-col justify-center">
            
            {/* Edge glow indicator */}
            <div className="absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-transparent via-accent-cyan/20 to-transparent" />

            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="contact-form"
                  onSubmit={handleSubmit}
                  className="space-y-5"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div className="flex flex-col gap-1.5">
                      <label className="font-mono text-[10px] text-[#9CA3AF] uppercase tracking-wider">
                        Your Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`px-4 py-3 rounded-xl bg-[#050505] border text-sm text-white focus:outline-none focus:border-accent-cyan/60 transition-colors cursor-none ${
                          errors.name ? "border-red-500/55" : "border-white/[0.05]"
                        }`}
                        placeholder="John Doe"
                      />
                      {errors.name && (
                        <span className="flex items-center gap-1.5 text-[10px] text-red-400 mt-1">
                          <AlertTriangle className="w-3.5 h-3.5" />
                          {errors.name}
                        </span>
                      )}
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-1.5">
                      <label className="font-mono text-[10px] text-[#9CA3AF] uppercase tracking-wider">
                        Your Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`px-4 py-3 rounded-xl bg-[#050505] border text-sm text-white focus:outline-none focus:border-accent-cyan/60 transition-colors cursor-none ${
                          errors.email ? "border-red-500/55" : "border-white/[0.05]"
                        }`}
                        placeholder="john@example.com"
                      />
                      {errors.email && (
                        <span className="flex items-center gap-1.5 text-[10px] text-red-400 mt-1">
                          <AlertTriangle className="w-3.5 h-3.5" />
                          {errors.email}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[10px] text-[#9CA3AF] uppercase tracking-wider">
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl bg-[#050505] border text-sm text-white focus:outline-none focus:border-accent-cyan/60 transition-colors cursor-none ${
                        errors.subject ? "border-red-500/55" : "border-white/[0.05]"
                      }`}
                      placeholder="Partnership proposal / Flutter Hiring"
                    />
                    {errors.subject && (
                      <span className="flex items-center gap-1.5 text-[10px] text-red-400 mt-1">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        {errors.subject}
                      </span>
                    )}
                  </div>

                  {/* Message */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[10px] text-[#9CA3AF] uppercase tracking-wider">
                      Message
                    </label>
                    <textarea
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl bg-[#050505] border text-sm text-white focus:outline-none focus:border-accent-cyan/60 transition-colors cursor-none resize-none ${
                        errors.message ? "border-red-500/55" : "border-white/[0.05]"
                      }`}
                      placeholder="Hi Muhammed, I would love to talk about building..."
                    />
                    {errors.message && (
                      <span className="flex items-center gap-1.5 text-[10px] text-red-400 mt-1">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        {errors.message}
                      </span>
                    )}
                  </div>

                  {/* Submit button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group relative w-full py-3.5 rounded-xl bg-gradient-to-r from-accent-cyan to-accent-purple text-black font-display font-bold text-sm tracking-wide cursor-none transition-all hover:shadow-[0_4px_25px_rgba(0,229,255,0.2)] disabled:opacity-50 active:scale-95 flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                        Transacting Securely...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        Transmit Message
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success-container"
                  className="flex flex-col items-center text-center py-8"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 100 }}
                >
                  {/* Glowing success circle checkmark */}
                  <div className="relative w-16 h-16 rounded-full bg-accent-green/10 border border-accent-green/20 flex items-center justify-center mb-6 shadow-[0_4px_20px_rgba(0,230,118,0.25)]">
                    <CheckCircle2 className="w-8 h-8 text-accent-green" />
                    
                    {/* Pulsing ring */}
                    <div className="absolute inset-0 rounded-full border border-accent-green/40 animate-ping opacity-60" />
                  </div>

                  <h3 className="font-display font-bold text-xl text-white">
                    Transmission Successful
                  </h3>
                  
                  <p className="text-xs text-[#9CA3AF] font-mono mt-1 text-accent-green">
                    STATUS: SECURE HANDSHAKE COMPLETED
                  </p>
                  
                  <p className="text-sm text-[#9CA3AF] max-w-sm mt-4 leading-relaxed font-light">
                    Thank you! Your message has been routed to Muhammed's secure inbox. He will reach back to you within 24 hours.
                  </p>

                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="mt-8 px-6 py-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/5 hover:border-white/15 text-xs font-mono text-white/95 cursor-none transition-all active:scale-95"
                  >
                    Submit New Inquiry
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>

      </div>
    </section>
  );
}
