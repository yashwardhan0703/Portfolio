import { motion } from "framer-motion";
import { FaPhoneAlt, FaEnvelope, FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { MapPin, Send, MessageSquare, FileText } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative bg-black text-white py-20 sm:py-24 overflow-hidden"
    >
      {/* Background Gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(59,130,246,0.1),transparent_45%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(139,92,246,0.1),transparent_45%)]" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <motion.span
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block mb-3 text-blue-400 text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-blue-400/10 border border-blue-400/30"
          >
            Get In Touch
          </motion.span>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3">
            <span className="bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent">
              Let's Work Together
            </span>
          </h2>

          <p className="text-white/50 max-w-lg mx-auto text-sm">
            Have a project in mind? Let's discuss how we can bring your ideas
            to life.
          </p>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            className="h-0.5 w-16 mx-auto mt-4 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500"
          />
        </motion.div>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Left – Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-2 mb-4">
              <MessageSquare className="text-purple-400 w-5 h-5" />
              <h3 className="text-lg font-semibold">Let's Connect</h3>
            </div>

            <p className="text-white/60 text-sm mb-6 leading-relaxed">
              I'm always open to discussing new projects, creative ideas, or
              opportunities. Whether you need cloud infrastructure setup, CI/CD automation,
              or Kubernetes management, let's talk!
            </p>

            {/* Contact Details */}
            <div className="space-y-3">
              {/* Email */}
              <motion.a
                href="mailto:7yashshakya@gmail.com"
                whileHover={{ x: 4 }}
                className="flex items-center gap-3 p-4 rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-blue-400/30 transition-all group"
              >
                <div className="w-10 h-10 rounded-lg bg-blue-400/10 flex items-center justify-center group-hover:bg-blue-400/20 transition-colors">
                  <FaEnvelope className="text-blue-400" />
                </div>
                <div>
                  <p className="text-[10px] text-white/40 uppercase tracking-wide">
                    Email
                  </p>
                  <p className="text-sm font-medium text-white group-hover:text-blue-400 transition-colors">
                    7yashshakya@gmail.com
                  </p>
                </div>
              </motion.a>

              {/* Phone */}
              <motion.a
                href="tel:+918319089168"
                whileHover={{ x: 4 }}
                className="flex items-center gap-3 p-4 rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-purple-400/30 transition-all group"
              >
                <div className="w-10 h-10 rounded-lg bg-purple-400/10 flex items-center justify-center group-hover:bg-purple-400/20 transition-colors">
                  <FaPhoneAlt className="text-purple-400" />
                </div>
                <div>
                  <p className="text-[10px] text-white/40 uppercase tracking-wide">
                    Phone
                  </p>
                  <p className="text-sm font-medium text-white group-hover:text-purple-400 transition-colors">
                    +91 83190 89168
                  </p>
                </div>
              </motion.a>

              {/* WhatsApp */}
              <motion.a
                href="https://wa.me/918319089168"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ x: 4 }}
                className="flex items-center gap-3 p-4 rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-cyan-400/30 transition-all group"
              >
                <div className="w-10 h-10 rounded-lg bg-cyan-400/10 flex items-center justify-center group-hover:bg-cyan-400/20 transition-colors">
                  <FaWhatsapp className="text-cyan-400" />
                </div>
                <div>
                  <p className="text-[10px] text-white/40 uppercase tracking-wide">
                    WhatsApp
                  </p>
                  <p className="text-sm font-medium text-white group-hover:text-cyan-400 transition-colors">
                    Chat on WhatsApp
                  </p>
                </div>
              </motion.a>

              {/* Location */}
              <motion.div
                whileHover={{ x: 4 }}
                className="flex items-center gap-3 p-4 rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-blue-400/30 transition-all group"
              >
                <div className="w-10 h-10 rounded-lg bg-blue-400/10 flex items-center justify-center group-hover:bg-blue-400/20 transition-colors">
                  <MapPin className="text-blue-400 w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] text-white/40 uppercase tracking-wide">
                    Location
                  </p>
                  <p className="text-sm font-medium text-white">Indore, Madhya Pradesh</p>
                </div>
              </motion.div>
            </div>

            {/* Social Links */}
            <div className="mt-6">
              <p className="text-white/40 text-xs mb-3">Find me on</p>
              <div className="flex gap-3">
                <motion.a
                  href="https://github.com/yashwardhan0703"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3, scale: 1.1 }}
                  className="w-10 h-10 rounded-lg bg-white/5 backdrop-blur-xl border border-white/10 flex items-center justify-center hover:border-blue-400/50 hover:shadow-[0_0_15px_rgba(59,130,246,0.25)] transition-all"
                >
                  <FaGithub className="text-white/60" />
                </motion.a>
                <motion.a
                  href="https://www.linkedin.com/in/yashwardhan-shakya-827578183/"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3, scale: 1.1 }}
                  className="w-10 h-10 rounded-lg bg-white/5 backdrop-blur-xl border border-white/10 flex items-center justify-center hover:border-purple-400/50 hover:shadow-[0_0_15px_rgba(139,92,246,0.25)] transition-all"
                >
                  <FaLinkedinIn className="text-white/60" />
                </motion.a>
                <motion.a
                  href="https://drive.google.com/file/d/10xu9g4ZixRdM4mKR6GGi0fRToC8gpvZ7/view"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3, scale: 1.1 }}
                  className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-400/30 flex items-center justify-center hover:border-blue-400/60 hover:shadow-[0_0_15px_rgba(59,130,246,0.25)] transition-all"
                >
                  <FileText className="text-blue-400 w-4 h-4" />
                </motion.a>
              </div>
            </div>
          </motion.div>

          {/* Right – Form */}
          <motion.form
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 sm:p-6 shadow-[0_15px_40px_rgba(0,0,0,0.4)]"
          >
            <div className="grid gap-4">
              <div>
                <label className="block text-white/50 text-xs mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full px-4 py-3 rounded-lg bg-black/50 border border-white/10 focus:outline-none focus:border-blue-400 text-white text-sm placeholder-white/25 transition-colors"
                />
              </div>

              <div>
                <label className="block text-white/50 text-xs mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  className="w-full px-4 py-3 rounded-lg bg-black/50 border border-white/10 focus:outline-none focus:border-purple-400 text-white text-sm placeholder-white/25 transition-colors"
                />
              </div>

              <div>
                <label className="block text-white/50 text-xs mb-1.5">
                  Subject
                </label>
                <input
                  type="text"
                  placeholder="Project Discussion"
                  className="w-full px-4 py-3 rounded-lg bg-black/50 border border-white/10 focus:outline-none focus:border-cyan-400 text-white text-sm placeholder-white/25 transition-colors"
                />
              </div>

              <div>
                <label className="block text-white/50 text-xs mb-1.5">
                  Message
                </label>
                <textarea
                  rows="3"
                  placeholder="Tell me about your project..."
                  className="w-full px-4 py-3 rounded-lg bg-black/50 border border-white/10 focus:outline-none focus:border-blue-400 text-white text-sm placeholder-white/25 resize-none transition-colors"
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="mt-2 w-full py-3 rounded-lg font-semibold text-sm bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 shadow-[0_0_30px_rgba(139,92,246,0.35)] hover:shadow-[0_0_45px_rgba(139,92,246,0.5)] transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                Send Message
              </motion.button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
