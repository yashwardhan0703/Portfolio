import { motion } from "framer-motion";
import { ExternalLink, Github, Folder } from "lucide-react";

const projects = [
  {
    title: "DR Healthcare Dashboard",
    category: "Full Stack",
    desc: "Complete healthcare admin dashboard with authentication, data management, and analytics.",
    tech: ["React", "Node.js", "MongoDB"],
    link: "https://dr-two-mu.vercel.app/",
    color: "orange",
  },
  {
    title: "Acore IT Hub",
    category: "3D Website",
    desc: "Modern 3D animated company portfolio with interactive elements and smooth animations.",
    tech: ["React", "Three.js", "Tailwind"],
    link: "https://acoreithub3dwebsite.vercel.app/",
    color: "teal",
  },
  {
    title: "NearProp Real Estate",
    category: "Web Platform",
    desc: "Property listing platform with advanced search filters and property management features.",
    tech: ["React", "Node.js", "MongoDB"],
    link: "https://www.nearprop.com/",
    color: "orange",
  },
  {
    title: "Draze India",
    category: "E-Commerce",
    desc: "Full-featured e-commerce platform with product catalog, cart, and payment integration.",
    tech: ["React", "Express", "MongoDB"],
    link: "https://drazeindia.com/",
    color: "teal",
  },
  {
    title: "Gharzo Reality",
    category: "Real Estate",
    desc: "Real estate website with property listings, search functionality, and lead management.",
    tech: ["React", "Node.js", "Tailwind"],
    link: "https://gharzoreality.com/",
    color: "orange",
  },
  {
    title: "Sayari Frontend",
    category: "Frontend",
    desc: "Beautiful frontend application with modern UI design and smooth user experience.",
    tech: ["React", "Tailwind", "Framer Motion"],
    link: "https://frontend-sayari.vercel.app/",
    color: "teal",
  },
  {
    title: "Dhanvi Drivers",
    category: "Web Application",
    desc: "Driver management platform with booking system and real-time tracking features.",
    tech: ["React", "Node.js", "MongoDB"],
    link: "https://dhanvi-drivers.vercel.app/",
    color: "orange",
  },
  {
    title: "Vyan Webs",
    category: "Portfolio",
    desc: "Creative web agency portfolio showcasing services and previous work.",
    tech: ["React", "Tailwind", "Animation"],
    link: "https://vyanwebs.vercel.app/",
    color: "teal",
  },
  {
    title: "JMS Platform",
    category: "Web Application",
    desc: "Job management system with user dashboard and application tracking.",
    tech: ["React", "Express", "MongoDB"],
    link: "https://jms-omega-khaki.vercel.app/",
    color: "orange",
  },
  {
    title: "Agro Shop",
    category: "E-Commerce",
    desc: "Agricultural products e-commerce platform with product catalog and ordering system.",
    tech: ["React", "Node.js", "MongoDB"],
    link: "https://agro-shop-seven.vercel.app/",
    color: "teal",
  },
  {
    title: "Finance India",
    category: "Finance",
    desc: "Financial services platform with loan calculators and service information.",
    tech: ["React", "Tailwind", "JavaScript"],
    link: "https://finace-india.vercel.app/",
    color: "orange",
  },
  {
    title: "Dev Kripa Fincorp",
    category: "Finance",
    desc: "Financial corporation website with services showcase and client portal.",
    tech: ["React", "Node.js", "Tailwind"],
    link: "https://devkripafincrop.vercel.app/",
    color: "teal",
  },
  {
    title: "Harks Rise",
    category: "Web Platform",
    desc: "Business platform with modern design and comprehensive service offerings.",
    tech: ["React", "Tailwind", "Framer Motion"],
    link: "https://harksrise.vercel.app/",
    color: "orange",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative bg-black text-white py-20 sm:py-24 overflow-hidden"
    >
      {/* Background Gradients */}
      <div className="absolute top-20 left-10 w-72 h-72 sm:w-96 sm:h-96 bg-orange-500/10 rounded-full blur-3xl animate-pulse" />
      <div
        className="absolute bottom-20 right-10 w-72 h-72 sm:w-96 sm:h-96 bg-teal-500/10 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: "1.5s" }}
      />

      {/* Section Title */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12 sm:mb-16 max-w-4xl mx-auto px-4 sm:px-6 relative z-10"
      >
        {/* Badge */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-block mb-4"
        >
          <span className="text-teal-400 text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-teal-400/10 border border-teal-400/30 shadow-[0_0_15px_rgba(20,184,166,0.2)]">
            Portfolio
          </span>
        </motion.div>

        {/* Main Heading */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white via-orange-100 to-teal-200 bg-clip-text text-transparent leading-tight">
          Featured{" "}
          <span className="bg-gradient-to-r from-orange-400 via-teal-400 to-orange-400 bg-clip-text text-transparent">
            Projects
          </span>
        </h2>

        {/* Subheading */}
        <p className="text-sm sm:text-base text-white/60 max-w-xl mx-auto leading-relaxed">
          A showcase of real-world projects built with modern technologies
        </p>

        {/* Decorative Line */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="h-0.5 w-16 mx-auto mt-6 rounded-full bg-gradient-to-r from-orange-500 via-teal-500 to-orange-500"
        />
      </motion.div>

      {/* Project Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 relative z-10">
        {projects.map((project, i) => {
          const colorClasses =
            project.color === "orange"
              ? {
                  badge: "text-orange-400 bg-orange-400/10 border-orange-400/20",
                  hover: "hover:border-orange-400/40",
                  shadow: "hover:shadow-[0_20px_50px_rgba(249,115,22,0.12)]",
                  glow: "bg-gradient-to-br from-orange-500/5 via-orange-500/5 to-transparent",
                  line: "via-orange-500/50",
                }
              : {
                  badge: "text-teal-400 bg-teal-400/10 border-teal-400/20",
                  hover: "hover:border-teal-400/40",
                  shadow: "hover:shadow-[0_20px_50px_rgba(20,184,166,0.12)]",
                  glow: "bg-gradient-to-br from-teal-500/5 via-teal-500/5 to-transparent",
                  line: "via-teal-500/50",
                };

          return (
            <motion.a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              viewport={{ once: true }}
              whileHover={{
                y: -6,
                transition: { duration: 0.2 },
              }}
              className={`group relative p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-white/[0.06] via-white/[0.02] to-transparent backdrop-blur-xl border border-white/10 ${colorClasses.shadow} ${colorClasses.hover} transition-all duration-300 overflow-hidden cursor-pointer block`}
            >
              {/* Hover Glow Effect */}
              <div
                className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${colorClasses.glow}`}
              />

              {/* Folder Icon & Link */}
              <div className="relative flex items-center justify-between mb-4">
                <Folder
                  className={`w-8 h-8 ${
                    project.color === "orange"
                      ? "text-orange-400"
                      : "text-teal-400"
                  }`}
                />
                <ExternalLink className="w-4 h-4 text-white/40 group-hover:text-white/80 transition-colors" />
              </div>

              {/* Category */}
              <span
                className={`relative inline-block mb-3 text-[10px] tracking-wide uppercase ${colorClasses.badge} px-2 py-0.5 rounded-full border font-semibold`}
              >
                {project.category}
              </span>

              {/* Title */}
              <h3 className="relative text-base sm:text-lg font-bold mb-2 text-white group-hover:text-white/90 transition-colors line-clamp-1">
                {project.title}
              </h3>

              {/* Description */}
              <p className="relative text-white/50 text-xs leading-relaxed mb-4 line-clamp-2 group-hover:text-white/60 transition-colors">
                {project.desc}
              </p>

              {/* Tech Stack */}
              <div className="relative flex flex-wrap gap-1.5">
                {project.tech.map((t, idx) => (
                  <span
                    key={idx}
                    className={`text-[10px] px-2 py-1 rounded-full bg-white/5 border border-white/10 text-white/50 font-medium`}
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Bottom Gradient Line */}
              <div
                className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent ${colorClasses.line} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
              />
            </motion.a>
          );
        })}
      </div>

      {/* View More Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mt-12"
      >
        <motion.a
          href="https://github.com/Vishaldhakad88"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/20 text-white/70 text-sm hover:text-white hover:border-orange-400/50 hover:shadow-[0_0_25px_rgba(249,115,22,0.15)] transition-all duration-300"
        >
          <Github className="w-4 h-4" />
          View More on GitHub
        </motion.a>
      </motion.div>
    </section>
  );
}
