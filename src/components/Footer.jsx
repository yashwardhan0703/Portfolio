import { motion } from "framer-motion";
import { FaLinkedinIn, FaGithub, FaHeart, FaWhatsapp } from "react-icons/fa";
import { Code2, Mail, Phone, MapPin } from "lucide-react";

const socialIcons = [
  { icon: FaGithub, link: "https://github.com/yashwardhan0703", label: "GitHub" },
  { icon: FaLinkedinIn, link: "https://www.linkedin.com/in/yashwardhan-shakya-827578183/", label: "LinkedIn" },
  { icon: FaWhatsapp, link: "https://wa.me/918319089168", label: "WhatsApp" },
];

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
  { name: "Resume", href: "https://drive.google.com/file/d/10xu9g4ZixRdM4mKR6GGi0fRToC8gpvZ7/view", external: true },
];

const skills = [
  "AWS",
  "Docker",
  "Kubernetes",
  "Terraform",
  "CI/CD",
  "DevOps",
];

export default function Footer() {
  return (
    <footer className="relative bg-black text-white pt-16 pb-6 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(59,130,246,0.08),transparent_40%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(139,92,246,0.08),transparent_40%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Top Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 mb-10">
          {/* Brand Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {/* Logo */}
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 via-purple-500 to-cyan-500 flex items-center justify-center">
                <Code2 className="text-white w-4 h-4" />
              </div>
              <span className="text-lg font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                Yashwardhan Shakya
              </span>
            </div>

            <p className="text-white/50 text-xs leading-relaxed mb-4">
              DevOps Engineer building scalable cloud infrastructure and
              automating deployment pipelines.
            </p>

            {/* Social Icons */}
            <div className="flex gap-2">
              {socialIcons.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.a
                    key={i}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -3, scale: 1.1 }}
                    className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:border-blue-400/50 hover:shadow-[0_0_12px_rgba(59,130,246,0.2)] transition-all"
                  >
                    <Icon className="text-white/60 text-sm hover:text-blue-400 transition-colors" />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="font-semibold text-sm mb-3 text-blue-400">
              Quick Links
            </h4>
            <ul className="space-y-2 text-white/50 text-xs">
              {quickLinks.map((link, i) => (
                <li key={i}>
                  <a
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className="hover:text-blue-400 transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-white/30 group-hover:bg-blue-400 transition-colors" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Skills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-semibold text-sm mb-3 text-purple-400">
              Technologies
            </h4>
            <ul className="space-y-2 text-white/50 text-xs">
              {skills.map((skill, i) => (
                <li key={i} className="flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-white/30" />
                  {skill}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="font-semibold text-sm mb-3 text-cyan-400">
              Contact
            </h4>
            <ul className="space-y-3 text-white/50 text-xs">
              <li className="flex items-start gap-2">
                <Mail className="text-blue-400 w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                <a
                  href="mailto:7yashshakya@gmail.com"
                  className="hover:text-blue-400 transition-colors break-all"
                >
                  7yashshakya@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="text-purple-400 w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                <a
                  href="tel:+918319089168"
                  className="hover:text-purple-400 transition-colors"
                >
                  +91 83190 89168
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="text-cyan-400 w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                <span>Indore, Madhya Pradesh, India</span>
              </li>
            </ul>

            {/* CTA */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="mt-4 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 text-blue-400 text-xs font-medium hover:border-blue-400/50 transition-all"
            >
              Hire Me
            </motion.button>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-6" />

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-white/40 text-xs">
          <p className="flex items-center gap-1.5">
            © {new Date().getFullYear()} Yashwardhan Shakya. Made with{" "}
            <FaHeart className="text-blue-400 text-[10px] animate-pulse" />
          </p>

          <p className="text-white/30">React.js + Tailwind CSS + Three.js</p>
        </div>
      </div>
    </footer>
  );
}
