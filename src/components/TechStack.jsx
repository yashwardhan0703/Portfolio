import { motion } from "framer-motion";

import {
  FaAws,
  FaDocker,
  FaGitAlt,
  FaGithub,
  FaLinux,
  FaPython,
  FaNpm,
} from "react-icons/fa";

import {
  SiKubernetes,
  SiTerraform,
  SiAnsible,
  SiJenkins,
  SiGithubactions,
  SiPrometheus,
  SiGrafana,
  SiRedis,
  SiNginx,
  SiVercel,
  SiMongodb,
  SiPostgresql,
} from "react-icons/si";

const techs = [
  { name: "AWS", icon: FaAws, color: "blue" },
  { name: "Docker", icon: FaDocker, color: "purple" },
  { name: "Kubernetes", icon: SiKubernetes, color: "cyan" },
  { name: "Terraform", icon: SiTerraform, color: "blue" },
  { name: "Ansible", icon: SiAnsible, color: "purple" },
  { name: "Jenkins", icon: SiJenkins, color: "cyan" },
  { name: "GitHub Actions", icon: SiGithubactions, color: "blue" },
  { name: "Prometheus", icon: SiPrometheus, color: "purple" },
  { name: "Grafana", icon: SiGrafana, color: "cyan" },
  { name: "Git", icon: FaGitAlt, color: "blue" },
  { name: "GitHub", icon: FaGithub, color: "purple" },
  { name: "Linux", icon: FaLinux, color: "cyan" },
  { name: "Python", icon: FaPython, color: "blue" },
  { name: "Nginx", icon: SiNginx, color: "purple" },
  { name: "Redis", icon: SiRedis, color: "cyan" },
  { name: "MongoDB", icon: SiMongodb, color: "blue" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "purple" },
  { name: "NPM", icon: FaNpm, color: "cyan" },
  { name: "Vercel", icon: SiVercel, color: "blue" },
];

export default function TechStack() {
  return (
    <section className="relative bg-black text-white py-24 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.08),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(139,92,246,0.08),transparent_50%)]" />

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
            className="inline-block mb-4 text-purple-400 text-sm font-bold tracking-widest uppercase px-4 py-1.5 rounded-full bg-purple-400/10 border border-purple-400/30"
          >
            Tech Stack
          </motion.span>

          <h2 className="text-3xl md:text-4xl font-bold">
            <span className="bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent">
              DevOps Technologies
            </span>
          </h2>

          <p className="mt-4 text-white/60 max-w-2xl mx-auto">
            Cloud platforms, containerization, CI/CD & infrastructure automation tools
          </p>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            className="h-1 w-24 mx-auto mt-6 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500"
          />
        </motion.div>

        {/* Marquee */}
        <div className="relative w-full overflow-hidden">
          {/* Left Fade */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-black to-transparent z-10" />
          {/* Right Fade */}
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-black to-transparent z-10" />

          <motion.div
            className="flex gap-6 w-max px-10 py-16"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              duration: 40,
              repeat: Infinity,
              ease: "linear",
              repeatType: "loop"
            }}
          >
            {[...techs, ...techs].map((tech, i) => {
              const Icon = tech.icon;
              const colorClasses =
                tech.color === "blue"
                  ? {
                      icon: "text-blue-400",
                      border: "hover:border-blue-400/50",
                      glow: "bg-[radial-gradient(circle,rgba(59,130,246,0.2),transparent_60%)]",
                      shadow:
                        "hover:shadow-[0_0_20px_rgba(59,130,246,0.2)]",
                    }
                  : tech.color === "purple"
                  ? {
                      icon: "text-purple-400",
                      border: "hover:border-purple-400/50",
                      glow: "bg-[radial-gradient(circle,rgba(139,92,246,0.2),transparent_60%)]",
                      shadow: "hover:shadow-[0_0_20px_rgba(139,92,246,0.2)]",
                    }
                  : {
                      icon: "text-cyan-400",
                      border: "hover:border-cyan-400/50",
                      glow: "bg-[radial-gradient(circle,rgba(34,211,238,0.2),transparent_60%)]",
                      shadow: "hover:shadow-[0_0_20px_rgba(34,211,238,0.2)]",
                    };

              return (
                <motion.div
                  key={i}
                  whileHover={{
                    y: -5,
                    scale: 1.05,
                  }}
                  className={`relative min-w-[100px] h-[100px] flex flex-col items-center justify-center rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 ${colorClasses.border} ${colorClasses.shadow} transition-all duration-300`}
                >
                  {/* Glow */}
                  <div
                    className={`absolute inset-0 rounded-2xl ${colorClasses.glow} opacity-0 hover:opacity-100 transition-opacity`}
                  />

                  {/* Icon */}
                  <Icon className={`text-3xl ${colorClasses.icon} z-10`} />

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
