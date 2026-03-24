import { motion, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import HeroCanvas from "../canvas/HeroCanvas";
import { FaGithub, FaLinkedinIn, FaAws, FaDocker } from "react-icons/fa";
import { HiOutlineMail, HiOutlineDocumentText } from "react-icons/hi";
import { SiKubernetes, SiTerraform, SiGithubactions } from "react-icons/si";
import myPhoto from "../assets/me.jpg";

const roles = [
  "DevOps Engineer",
  "Cloud Engineer",
  "Site Reliability Engineer",
  "Cloud Architect",
  "Automation Engineer",
  "Platform Engineer",
];

export default function Hero() {
  const mouse = useRef({ x: 0, y: 0 });
  const [currentRole, setCurrentRole] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    const role = roles[currentRole];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayText.length < role.length) {
            setDisplayText(role.slice(0, displayText.length + 1));
          } else {
            setTimeout(() => setIsDeleting(true), 2000);
          }
        } else {
          if (displayText.length > 0) {
            setDisplayText(displayText.slice(0, -1));
          } else {
            setIsDeleting(false);
            setCurrentRole((prev) => (prev + 1) % roles.length);
          }
        }
      },
      isDeleting ? 50 : 100
    );

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentRole]);

  const handleMouseMove = (e) => {
    if (window.innerWidth < 768) return;
    const { innerWidth, innerHeight } = window;
    mouse.current.x = (e.clientX / innerWidth - 0.5) * 2;
    mouse.current.y = (e.clientY / innerHeight - 0.5) * 2;
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen pt-24 md:pt-28 bg-black text-white overflow-hidden"
      style={{ transform: 'translateZ(0)', willChange: 'auto' }}
    >
      {/* Animated Gradient Background */}
      <div className="absolute inset-0" style={{ transform: 'translateZ(0)' }}>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(59,130,246,0.15),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(139,92,246,0.15),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.08),transparent_70%)]" />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: i % 3 === 0 ? "#3b82f6" : i % 3 === 1 ? "#8b5cf6" : "#22d3ee",
            }}
            animate={{
              y: [-20, 20, -20],
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Grid Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-6 items-center min-h-[calc(100vh-7rem)]" style={{ transform: 'translateZ(0)' }}>
        {/* Left Text */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center lg:text-left order-2 lg:order-1"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 mb-4"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-teal-500"></span>
            </span>
            <span className="text-teal-400 text-xs font-medium tracking-wide">
              Available for Opportunities
            </span>
          </motion.div>

          {/* Main Heading */}
          <div className="space-y-1">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-white/60 text-sm md:text-base font-medium"
            >
              Hello, I'm
            </motion.p>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="text-2xl sm:text-3xl md:text-4xl font-bold text-white"
            >
              Yashwardhan Shakya
            </motion.h1>

            {/* Typing Effect */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="h-10 sm:h-12 md:h-14 flex items-center justify-center lg:justify-start"
            >
              <p className="text-xl sm:text-2xl md:text-3xl font-semibold bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                {displayText}
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="inline-block w-0.5 h-5 sm:h-6 md:h-8 bg-blue-400 ml-1 align-middle"
                />
              </p>
            </motion.div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-white/60 text-sm md:text-base max-w-md mx-auto lg:mx-0 leading-relaxed pt-2"
            >
              Automating deployments & building scalable{" "}
              <span className="text-blue-400 font-medium">Cloud Infrastructure</span> &
              ensuring reliable{" "}
              <span className="text-purple-400 font-medium">
                CI/CD Pipelines
              </span>
            </motion.p>
          </div>

          {/* Tech Tags */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-wrap gap-2 justify-center lg:justify-start mt-5"
          >
            {[
              "AWS",
              "Docker",
              "Kubernetes",
              "Terraform",
              "CI/CD",
            ].map((tag, i) => (
              <span
                key={i}
                className={`text-xs px-3 py-1.5 rounded-full border ${
                  i < 3
                    ? "border-blue-500/30 text-blue-400 bg-blue-500/10"
                    : "border-purple-500/30 text-purple-400 bg-purple-500/10"
                }`}
              >
                {tag}
              </span>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="mt-8 flex flex-wrap gap-3 justify-center lg:justify-start"
          >
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="group px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 shadow-[0_0_25px_rgba(139,92,246,0.4)] hover:shadow-[0_0_40px_rgba(139,92,246,0.6)] transition-all duration-300 font-semibold text-sm flex items-center gap-2"
            >
              <HiOutlineMail className="text-lg" />
              Hire Me
            </motion.button>

            <motion.a
              href="https://drive.google.com/file/d/10xu9g4ZixRdM4mKR6GGi0fRToC8gpvZ7/view"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 rounded-xl border border-purple-500/50 hover:border-purple-400 hover:bg-purple-500/10 transition-all duration-300 font-semibold text-sm text-purple-400 flex items-center gap-2"
            >
              <HiOutlineDocumentText className="text-lg" />
              Resume
            </motion.a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="mt-8 flex gap-3 justify-center lg:justify-start"
          >
            {[
              { icon: FaGithub, link: "https://github.com/yashwardhan0703", label: "GitHub" },
              { icon: FaLinkedinIn, link: "https://www.linkedin.com/in/yashwardhan-shakya-827578183/", label: "LinkedIn" },
            ].map((social, i) => (
              <motion.a
                key={i}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3, scale: 1.1 }}
                className="w-10 h-10 rounded-lg bg-white/5 backdrop-blur-xl border border-white/10 flex items-center justify-center hover:border-purple-400/50 hover:shadow-[0_0_15px_rgba(139,92,246,0.3)] transition-all duration-300"
              >
                <social.icon className="text-lg text-white/70 hover:text-purple-400" />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* Right – Photo + 3D Canvas */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="relative w-full h-[380px] sm:h-[420px] md:h-[480px] lg:h-[520px] order-1 lg:order-2 flex items-center justify-center"
        >
          {/* Glow Behind */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.15),transparent_60%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(20,184,166,0.1),transparent_50%)]" />

          {/* 3D Canvas Background */}
          <div className="absolute inset-0 z-0 overflow-hidden">
            {isLoaded && <HeroCanvas mouse={mouse} />}
          </div>

          {/* Profile Photo Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5, rotateY: -30 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1, delay: 0.8, type: "spring" }}
            className="relative z-10"
          >
            {/* Outer Glow Ring */}
            <div className="absolute -inset-3 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 opacity-50 blur-xl" />

            {/* Rotating Border */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-1.5 rounded-full"
              style={{
                background:
                  "conic-gradient(from 0deg, #3b82f6, #8b5cf6, #22d3ee, #3b82f6, #8b5cf6)",
              }}
            />

            {/* Photo Frame */}
            <div className="relative w-44 h-44 sm:w-52 sm:h-52 md:w-56 md:h-56 rounded-full overflow-hidden border-3 border-black/50 shadow-[0_0_50px_rgba(59,130,246,0.3),0_0_80px_rgba(139,92,246,0.15)]">
              {/* Inner Gradient Border */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500/20 via-transparent to-purple-500/20" />

              {/* Photo */}
              <img
                src={myPhoto}
                alt="Profile"
                className="w-full h-full object-cover object-top"
              />

              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
            </div>

            {/* Status Badge */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1.5, type: "spring" }}
              className="absolute -bottom-1 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs font-semibold shadow-[0_0_15px_rgba(139,92,246,0.4)] whitespace-nowrap"
            >
              DevOps & Cloud Infrastructure
            </motion.div>
          </motion.div>

          {/* Floating Tech Badges - Reduced from 4 to 2 */}
          <motion.div
            animate={{ y: [-8, 8, -8] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute top-6 left-4 lg:left-2 px-3 py-1.5 rounded-lg bg-blue-500/20 backdrop-blur-xl border border-blue-500/30 text-blue-400 text-xs font-semibold shadow-[0_0_15px_rgba(59,130,246,0.2)] z-20"
          >
            AWS
          </motion.div>

          <motion.div
            animate={{ y: [8, -8, 8] }}
            transition={{ duration: 4, repeat: Infinity, delay: 1 }}
            className="absolute top-14 right-4 lg:right-2 px-3 py-1.5 rounded-lg bg-purple-500/20 backdrop-blur-xl border border-purple-500/30 text-purple-400 text-xs font-semibold shadow-[0_0_15px_rgba(139,92,246,0.2)] z-20"
          >
            Docker
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 rounded-full border-2 border-white/20 flex justify-center pt-1.5"
        >
          <motion.div
            animate={{ y: [0, 6, 0], opacity: [1, 0, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-1 rounded-full bg-purple-400"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
