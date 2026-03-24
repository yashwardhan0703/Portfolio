import { motion } from "framer-motion";
import { FaLinkedinIn, FaGithub, FaWhatsapp } from "react-icons/fa";
import { Mail } from "lucide-react";

export default function FloatingActions() {
  return (
    <>
      {/* WhatsApp Button (Left) */}
      <motion.a
        href="https://wa.me/918319089168"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1 }}
        whileHover={{ scale: 1.15, rotate: -6 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-4 sm:bottom-6 left-4 sm:left-6 z-50 w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center bg-gradient-to-br from-green-500 to-green-600 shadow-[0_0_25px_rgba(34,197,94,0.5)] hover:shadow-[0_0_40px_rgba(34,197,94,0.7)] transition-shadow"
        aria-label="WhatsApp"
      >
        <FaWhatsapp className="text-white text-xl sm:text-2xl" />
      </motion.a>

      {/* LinkedIn Button (Right) */}
      <motion.a
        href="https://www.linkedin.com/in/yashwardhan-shakya-827578183/"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.2 }}
        whileHover={{ scale: 1.15, rotate: 6 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-50 w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center bg-gradient-to-br from-teal-500 to-teal-600 shadow-[0_0_25px_rgba(20,184,166,0.5)] hover:shadow-[0_0_40px_rgba(20,184,166,0.7)] transition-shadow"
        aria-label="LinkedIn"
      >
        <FaLinkedinIn className="text-white text-lg sm:text-xl" />
      </motion.a>

      {/* GitHub Button (Above LinkedIn) */}
      <motion.a
        href="https://github.com/yashwardhan0703"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.4 }}
        whileHover={{ scale: 1.15, rotate: -6 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-[70px] sm:bottom-[88px] right-4 sm:right-6 z-50 w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center bg-white/10 backdrop-blur-xl border border-white/20 hover:border-orange-400/50 shadow-[0_0_15px_rgba(0,0,0,0.3)] hover:shadow-[0_0_25px_rgba(249,115,22,0.35)] transition-all"
        aria-label="GitHub"
      >
        <FaGithub className="text-white text-base sm:text-lg" />
      </motion.a>

      {/* Email Button (Above WhatsApp) */}
      <motion.a
        href="mailto:7yashshakya@gmail.com"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.4 }}
        whileHover={{ scale: 1.15, rotate: 6 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-[70px] sm:bottom-[88px] left-4 sm:left-6 z-50 w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center bg-gradient-to-br from-orange-500 to-orange-600 shadow-[0_0_20px_rgba(249,115,22,0.4)] hover:shadow-[0_0_30px_rgba(249,115,22,0.6)] transition-shadow"
        aria-label="Email"
      >
        <Mail className="text-white w-4 h-4 sm:w-5 sm:h-5" />
      </motion.a>
    </>
  );
}
