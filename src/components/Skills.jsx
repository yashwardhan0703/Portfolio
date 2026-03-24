import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaAws,
  FaDocker,
  FaGitAlt,
  FaGithub,
  FaLinux,
  FaPython,
} from "react-icons/fa";
import {
  SiKubernetes,
  SiTerraform,
  SiAnsible,
  SiJenkins,
  SiGithubactions,
  SiPrometheus,
  SiGrafana,
  SiAmazonec2,
  SiAmazoncloudwatch,
  SiRedis,
  SiNginx,
} from "react-icons/si";
import {
  Cloud,
  Server,
  Shield,
  Wrench,
  Zap,
  CheckCircle,
  TrendingUp,
  Target,
  Database,
  Activity,
} from "lucide-react";

const skillCategories = [
  {
    title: "Cloud Platforms",
    icon: Cloud,
    color: "blue",
    skills: [
      { name: "AWS (EC2, S3, RDS)", icon: FaAws },
      { name: "AWS Lambda", icon: FaAws },
      { name: "CloudWatch", icon: SiAmazoncloudwatch },
      { name: "VPC & IAM", icon: FaAws },
    ],
    description: "Cloud Infrastructure Design & Management",
  },
  {
    title: "Containerization",
    icon: Server,
    color: "purple",
    skills: [
      { name: "Docker", icon: FaDocker },
      { name: "Kubernetes", icon: SiKubernetes },
      { name: "Docker Compose", icon: FaDocker },
      { name: "Helm Charts", icon: SiKubernetes },
    ],
    description: "Container Orchestration & Management",
  },
  {
    title: "CI/CD & Automation",
    icon: Zap,
    color: "cyan",
    skills: [
      { name: "GitHub Actions", icon: SiGithubactions },
      { name: "Jenkins", icon: SiJenkins },
      { name: "GitLab CI", icon: FaGitAlt },
      { name: "ArgoCD", icon: FaGitAlt },
    ],
    description: "Pipeline Automation & Continuous Deployment",
  },
  {
    title: "Infrastructure as Code",
    icon: Target,
    color: "blue",
    skills: [
      { name: "Terraform", icon: SiTerraform },
      { name: "Ansible", icon: SiAnsible },
      { name: "CloudFormation", icon: FaAws },
      { name: "Pulumi", icon: FaPython },
    ],
    description: "IaC & Configuration Management",
  },
  {
    title: "Monitoring & Logging",
    icon: Activity,
    color: "purple",
    skills: [
      { name: "Prometheus", icon: SiPrometheus },
      { name: "Grafana", icon: SiGrafana },
      { name: "ELK Stack", icon: Database },
      { name: "CloudWatch", icon: SiAmazoncloudwatch },
    ],
    description: "Observability & Performance Monitoring",
  },
  {
    title: "Tools & Scripting",
    icon: Wrench,
    color: "cyan",
    skills: [
      { name: "Git & GitHub", icon: FaGithub },
      { name: "Linux/Unix", icon: FaLinux },
      { name: "Bash Scripting", icon: FaLinux },
      { name: "Python", icon: FaPython },
    ],
    description: "Version Control & Automation Scripting",
  },
];

const keyStrengths = [
  "Cloud Infrastructure Design & Migration",
  "CI/CD Pipeline Implementation",
  "Kubernetes Cluster Management",
  "Infrastructure as Code (Terraform)",
  "Monitoring & Observability Setup",
  "Security Best Practices & Compliance",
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
            DevOps, Cloud Infrastructure & Automation expertise
          </p>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            className="h-0.5 w-20 mx-auto mt-6 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500"
          />
        </motion.div>

        {/* Skills Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 mb-16">
          {skillCategories.map((category, i) => {
            const CategoryIcon = category.icon;
            const isHovered = hoveredCategory === i;
            const colorClasses =
              category.color === "blue"
                ? {
                    border: "border-blue-400/50",
                    shadow: "shadow-[0_0_25px_rgba(59,130,246,0.25)]",
                    text: "text-blue-400",
                    bg: "bg-blue-400/10",
                    glow: "bg-[radial-gradient(circle,rgba(59,130,246,0.15),transparent_70%)]",
                  }
                : category.color === "purple"
                ? {
                    border: "border-purple-400/50",
                    shadow: "shadow-[0_0_25px_rgba(139,92,246,0.25)]",
                    text: "text-purple-400",
                    bg: "bg-purple-400/10",
                    glow: "bg-[radial-gradient(circle,rgba(139,92,246,0.15),transparent_70%)]",
                  }
                : {
                    border: "border-cyan-400/50",
                    shadow: "shadow-[0_0_25px_rgba(34,211,238,0.25)]",
                    text: "text-cyan-400",
                    bg: "bg-cyan-400/10",
                    glow: "bg-[radial-gradient(circle,rgba(34,211,238,0.15),transparent_70%)]",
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
                  y: -4,
                  scale: 1.02,
                }}
                className={`relative p-5 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 transition-all duration-300 ${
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
                    isHovered ? "scale-105" : ""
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
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.05),transparent_70%)] rounded-2xl" />

          <div className="relative grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Zap className="text-purple-400 w-5 h-5" />
                <h3 className="text-xl font-bold">Key Strengths</h3>
              </div>
              <p className="text-white/60 text-sm">
                Result-driven DevOps engineer delivering reliable & scalable infrastructure.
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
                  className="flex items-center gap-2 p-2.5 rounded-lg bg-white/5 border border-white/5 hover:border-purple-400/30 transition-colors"
                >
                  <CheckCircle className="text-purple-400 w-4 h-4 flex-shrink-0" />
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
