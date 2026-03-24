import { motion } from "framer-motion";

import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaNpm,
} from "react-icons/fa";

import {
  SiJavascript,
  SiTypescript,
  SiExpress,
  SiMongodb,
  SiTailwindcss,
  SiPostman,
  SiVite,
  SiVercel,
} from "react-icons/si";

const techs = [
  { name: "HTML5", icon: FaHtml5, color: "orange" },
  { name: "CSS3", icon: FaCss3Alt, color: "teal" },
  { name: "JavaScript", icon: SiJavascript, color: "orange" },
  { name: "React", icon: FaReact, color: "teal" },
  { name: "Node.js", icon: FaNodeJs, color: "orange" },
  { name: "Express", icon: SiExpress, color: "teal" },
  { name: "MongoDB", icon: SiMongodb, color: "orange" },
  { name: "TypeScript", icon: SiTypescript, color: "teal" },
  { name: "Tailwind", icon: SiTailwindcss, color: "orange" },
  { name: "Git", icon: FaGitAlt, color: "teal" },
  { name: "GitHub", icon: FaGithub, color: "orange" },
  { name: "Postman", icon: SiPostman, color: "teal" },
  { name: "NPM", icon: FaNpm, color: "orange" },
  { name: "Vite", icon: SiVite, color: "teal" },
  { name: "Vercel", icon: SiVercel, color: "orange" },
];

export default function TechStack() {
  return (
    <section className="relative bg-black text-white py-24 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(249,115,22,0.08),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(20,184,166,0.08),transparent_50%)]" />

      {/* Black overlay */}
      <div className="absolute inset-0 bg-black/70" />

      <div className="relative z-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 px-6"
        >
          <motion.span
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block mb-4 text-teal-400 text-sm font-bold tracking-widest uppercase px-4 py-1.5 rounded-full bg-teal-400/10 border border-teal-400/30"
          >
            Tech Stack
          </motion.span>

          <h2 className="text-3xl md:text-4xl font-bold">
            <span className="bg-gradient-to-r from-white via-orange-100 to-teal-200 bg-clip-text text-transparent">
              Technologies I Work With
            </span>
          </h2>

          <p className="mt-4 text-white/60 max-w-2xl mx-auto">
            Modern and industry-leading technologies powering scalable web
            applications
          </p>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            className="h-1 w-24 mx-auto mt-6 rounded-full bg-gradient-to-r from-orange-500 to-teal-500"
          />
        </motion.div>

        {/* Marquee */}
        <div className="relative w-full overflow-hidden">
          {/* Left Fade */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-black to-transparent z-10" />
          {/* Right Fade */}
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-black to-transparent z-10" />

          <motion.div
            className="flex gap-8 w-max px-10 py-16"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {[...techs, ...techs].map((tech, i) => {
              const Icon = tech.icon;
              const colorClasses =
                tech.color === "orange"
                  ? {
                      icon: "text-orange-400",
                      border: "hover:border-orange-400/50",
                      glow: "bg-[radial-gradient(circle,rgba(249,115,22,0.35),transparent_60%)]",
                      shadow:
                        "hover:shadow-[0_0_30px_rgba(249,115,22,0.3)]",
                    }
                  : {
                      icon: "text-teal-400",
                      border: "hover:border-teal-400/50",
                      glow: "bg-[radial-gradient(circle,rgba(20,184,166,0.35),transparent_60%)]",
                      shadow: "hover:shadow-[0_0_30px_rgba(20,184,166,0.3)]",
                    };

              return (
                <motion.div
                  key={i}
                  whileHover={{
                    y: -10,
                    rotateX: 10,
                    rotateY: -10,
                    scale: 1.1,
                  }}
                  style={{ transformStyle: "preserve-3d" }}
                  className={`relative min-w-[110px] h-[110px] flex flex-col items-center justify-center rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 ${colorClasses.border} ${colorClasses.shadow} transition-all duration-300`}
                >
                  {/* Glow */}
                  <div
                    className={`absolute inset-0 rounded-2xl ${colorClasses.glow} opacity-0 hover:opacity-100 transition-opacity`}
                  />

                  {/* Icon */}
                  <Icon className={`text-4xl ${colorClasses.icon} z-10`} />

                  {/* Name */}
                  <span className="mt-2 text-xs text-white/70 z-10">
                    {tech.name}
                  </span>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
