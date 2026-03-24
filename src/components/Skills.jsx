import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaFacebook,
  FaInstagram,
} from "react-icons/fa";
import {
  SiJavascript,
  SiExpress,
  SiMongodb,
  SiTailwindcss,
  SiPostman,
  SiGoogleads,
  SiMeta,
} from "react-icons/si";
import {
  Layout,
  Server,
  Database,
  Wrench,
  Zap,
  CheckCircle,
  TrendingUp,
  Target,
} from "lucide-react";

const skillCategories = [
  {
    title: "Frontend Development",
    icon: Layout,
    color: "orange",
    skills: [
      { name: "HTML5", icon: FaHtml5 },
      { name: "CSS3", icon: FaCss3Alt },
      { name: "JavaScript (ES6+)", icon: SiJavascript },
      { name: "React.js", icon: FaReact },
      { name: "Tailwind CSS", icon: SiTailwindcss },
    ],
    description: "Responsive & Mobile-First Design with Modern UI",
  },
  {
    title: "Backend Development",
    icon: Server,
    color: "teal",
    skills: [
      { name: "Node.js", icon: FaNodeJs },
      { name: "Express.js", icon: SiExpress },
    ],
    description: "REST API, Authentication & MVC Architecture",
  },
  {
    title: "Database",
    icon: Database,
    color: "orange",
    skills: [{ name: "MongoDB", icon: SiMongodb }],
    description: "MongoDB & Mongoose for scalable data",
  },
  {
    title: "Digital Marketing",
    icon: TrendingUp,
    color: "teal",
    skills: [
      { name: "Meta Ads", icon: SiMeta },
      { name: "Facebook Ads", icon: FaFacebook },
      { name: "Instagram Ads", icon: FaInstagram },
      { name: "Google Ads", icon: SiGoogleads },
    ],
    description: "Meta Campaigns, PPC & Social Media Marketing",
  },
  {
    title: "Tools & Workflow",
    icon: Wrench,
    color: "orange",
    skills: [
      { name: "Git", icon: FaGitAlt },
      { name: "GitHub", icon: FaGithub },
      { name: "Postman", icon: SiPostman },
    ],
    description: "Version Control & API Testing",
  },
];

const keyStrengths = [
  "Full Stack Web Application Development",
  "Dashboard & Admin Panel Development",
  "Meta & Facebook Campaign Management",
  "Clean & Scalable Code Structure",
  "Performance Optimization",
];

export default function Skills() {
  const [hoveredCategory, setHoveredCategory] = useState(null);

  return (
    <section
      id="skills"
      className="relative bg-black text-white py-24 overflow-hidden"
    >
      {/* Background Gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(249,115,22,0.1),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(20,184,166,0.1),transparent_50%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block mb-4 text-orange-400 text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-orange-400/10 border border-orange-400/30"
          >
            What I Do
          </motion.span>

          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-white via-orange-100 to-teal-200 bg-clip-text text-transparent">
              Skills & Services
            </span>
          </h2>

          <p className="text-white/60 max-w-xl mx-auto text-sm sm:text-base">
            MERN Stack Development + Digital Marketing expertise
          </p>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            className="h-0.5 w-20 mx-auto mt-6 rounded-full bg-gradient-to-r from-orange-500 via-teal-500 to-orange-500"
          />
        </motion.div>

        {/* Skills Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 mb-16">
          {skillCategories.map((category, i) => {
            const CategoryIcon = category.icon;
            const isHovered = hoveredCategory === i;
            const colorClasses =
              category.color === "orange"
                ? {
                    border: "border-orange-400/50",
                    shadow: "shadow-[0_0_25px_rgba(249,115,22,0.25)]",
                    text: "text-orange-400",
                    bg: "bg-orange-400/10",
                    glow: "bg-[radial-gradient(circle,rgba(249,115,22,0.15),transparent_70%)]",
                  }
                : {
                    border: "border-teal-400/50",
                    shadow: "shadow-[0_0_25px_rgba(20,184,166,0.25)]",
                    text: "text-teal-400",
                    bg: "bg-teal-400/10",
                    glow: "bg-[radial-gradient(circle,rgba(20,184,166,0.15),transparent_70%)]",
                  };

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                onMouseEnter={() => setHoveredCategory(i)}
                onMouseLeave={() => setHoveredCategory(null)}
                whileHover={{
                  y: -8,
                  rotateX: 4,
                  rotateY: -4,
                }}
                style={{ transformStyle: "preserve-3d" }}
                className={`relative p-5 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 transition-all duration-400 ${
                  isHovered
                    ? `${colorClasses.border} ${colorClasses.shadow}`
                    : ""
                }`}
              >
                {/* Hover Glow */}
                <div
                  className={`absolute inset-0 rounded-2xl ${colorClasses.glow} opacity-0 transition-opacity duration-400 ${
                    isHovered ? "opacity-100" : ""
                  }`}
                />

                {/* Icon */}
                <div
                  className={`relative w-11 h-11 rounded-lg mb-4 flex items-center justify-center ${colorClasses.bg} transition-transform duration-300 ${
                    isHovered ? "scale-110" : ""
                  }`}
                >
                  <CategoryIcon className={`${colorClasses.text} w-5 h-5`} />
                </div>

                {/* Title */}
                <h3 className="relative text-base font-bold mb-3">
                  {category.title}
                </h3>

                {/* Skills */}
                <div className="relative space-y-2 mb-3">
                  {category.skills.map((skill, idx) => {
                    const SkillIcon = skill.icon;
                    return (
                      <div
                        key={idx}
                        className="flex items-center gap-2 text-white/70"
                      >
                        <SkillIcon className={`${colorClasses.text} text-sm`} />
                        <span className="text-xs">{skill.name}</span>
                      </div>
                    );
                  })}
                </div>

                {/* Description */}
                <p className="relative text-white/40 text-xs leading-relaxed">
                  {category.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Key Strengths Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative p-8 rounded-2xl bg-gradient-to-br from-white/5 to-transparent backdrop-blur-xl border border-white/10"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.05),transparent_70%)] rounded-2xl" />

          <div className="relative grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Zap className="text-orange-400 w-5 h-5" />
                <h3 className="text-xl font-bold">Key Strengths</h3>
              </div>
              <p className="text-white/60 text-sm">
                Result-driven developer & marketer delivering real business
                value.
              </p>
            </div>

            <div className="space-y-3">
              {keyStrengths.map((strength, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-center gap-2 p-2.5 rounded-lg bg-white/5 border border-white/5 hover:border-teal-400/30 transition-colors"
                >
                  <CheckCircle className="text-teal-400 w-4 h-4 flex-shrink-0" />
                  <span className="text-white/70 text-sm">{strength}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
