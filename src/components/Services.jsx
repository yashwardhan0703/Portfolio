import { motion } from "framer-motion";
import {
  Cloud,
  Server,
  Zap,
  Shield,
  Activity,
  Terminal,
  Database,
  Lock,
  ArrowUpRight,
  GitBranch,
  Container,
  FileCode,
} from "lucide-react";

const services = [
  {
    id: 1,
    title: "Cloud Infrastructure",
    description: "Architect scalable, secure, and cost-effective cloud solutions across AWS, Azure, and GCP platforms.",
    icon: Cloud,
    tools: ["AWS", "Azure", "GCP", "VPC"],
    color: "#f97316",
  },
  {
    id: 2,
    title: "CI/CD Pipelines",
    description: "Automate build, test, and deployment workflows for rapid and reliable software delivery.",
    icon: Zap,
    tools: ["Jenkins", "GitHub Actions", "GitLab CI", "ArgoCD"],
    color: "#14b8a6",
  },
  {
    id: 3,
    title: "Container Platform",
    description: "Build and orchestrate containerized applications with Kubernetes at enterprise scale.",
    icon: Container,
    tools: ["Docker", "K8s", "Helm", "Istio"],
    color: "#f97316",
  },
  {
    id: 4,
    title: "Infrastructure as Code",
    description: "Provision and manage infrastructure through code for consistency and repeatability.",
    icon: FileCode,
    tools: ["Terraform", "Ansible", "Pulumi", "CloudFormation"],
    color: "#14b8a6",
  },
  {
    id: 5,
    title: "Monitoring & Observability",
    description: "Implement comprehensive monitoring, logging, and alerting for production systems.",
    icon: Activity,
    tools: ["Prometheus", "Grafana", "ELK", "Datadog"],
    color: "#f97316",
  },
  {
    id: 6,
    title: "DevSecOps",
    description: "Embed security into every stage of the DevOps lifecycle with automated compliance.",
    icon: Lock,
    tools: ["Vault", "SonarQube", "Trivy", "Snyk"],
    color: "#14b8a6",
  },
  {
    id: 7,
    title: "Site Reliability",
    description: "Ensure high availability, performance optimization, and incident response excellence.",
    icon: Shield,
    tools: ["SLO/SLI", "PagerDuty", "Auto-Scaling", "DR"],
    color: "#f97316",
  },
  {
    id: 8,
    title: "Database Operations",
    description: "Manage, optimize, and automate database systems for reliability and performance.",
    icon: Database,
    tools: ["PostgreSQL", "MySQL", "MongoDB", "Redis"],
    color: "#14b8a6",
  },
];

const terminalLines = [
  { text: "$ terraform apply", color: "text-green-400" },
  { text: "Initializing the backend...", color: "text-white/60" },
  { text: "Plan: 12 to add, 0 to change, 0 to destroy.", color: "text-blue-400" },
  { text: "$ kubectl get pods", color: "text-green-400" },
  { text: "nginx-deployment   3/3   Running", color: "text-white/60" },
  { text: "$ docker ps", color: "text-green-400" },
  { text: "CONTAINER ID   STATUS", color: "text-white/60" },
];

export default function Services() {
  return (
    <section id="services" className="relative bg-black text-white py-28 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
      </div>

      {/* Scanlines Effect */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.1) 2px, rgba(255,255,255,0.1) 4px)"
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/30">
              <Terminal className="w-4 h-4 text-orange-400" />
              <span className="text-orange-400 text-xs font-semibold tracking-wide">DEVOPS SERVICES</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Building{" "}
              <span className="bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
                Reliable
              </span>{" "}
              Infrastructure at{" "}
              <span className="bg-gradient-to-r from-teal-400 to-teal-600 bg-clip-text text-transparent">
                Scale
              </span>
            </h1>

            <p className="text-white/60 text-lg max-w-xl">
              From cloud migration to automated deployments, I help businesses achieve 
              faster delivery with enterprise-grade reliability.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-white/70 text-sm">Available for projects</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-orange-400" />
                <span className="text-white/70 text-sm">50+ Deployments</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-teal-400" />
                <span className="text-white/70 text-sm">99.99% Uptime</span>
              </div>
            </div>
          </motion.div>

          {/* Terminal Animation */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="hidden lg:block"
          >
            <div className="relative rounded-xl overflow-hidden bg-gray-900/80 border border-white/10 shadow-2xl">
              <div className="flex items-center gap-2 px-4 py-3 bg-gray-800/50 border-b border-white/10">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="text-white/40 text-xs ml-2">devops@terminal</span>
              </div>
              <div className="p-4 font-mono text-xs space-y-2 h-48 overflow-hidden">
                {terminalLines.map((line, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.3 }}
                    className={line.color}
                  >
                    {line.text}
                  </motion.div>
                ))}
                <motion.div
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="w-2 h-4 bg-orange-400 inline-block"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Services Grid - Bento Box Style */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((service, i) => {
            const Icon = service.icon;
            const isLarge = i === 0 || i === 3;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ 
                  scale: 1.02,
                  transition: { duration: 0.2 }
                }}
                className={`group relative rounded-2xl bg-gradient-to-br from-white/10 via-white/5 to-transparent backdrop-blur-xl border border-white/10 overflow-hidden ${
                  isLarge ? "md:col-span-2" : ""
                }`}
              >
                {/* Hover Glow */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(circle at ${i % 2 === 0 ? '80%' : '20%'} ${i % 3 === 0 ? '20%' : '80%'}, ${service.color}20, transparent 60%)`
                  }}
                />

                <div className="relative p-6">
                  {/* Icon & Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div 
                      className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                      style={{ backgroundColor: `${service.color}15` }}
                    >
                      <Icon className="w-6 h-6" style={{ color: service.color }} />
                    </div>
                    <ArrowUpRight 
                      className="w-5 h-5 text-white/30 group-hover:text-white/70 transition-colors group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-bold mb-2 text-white group-hover:text-white/90">
                    {service.title}
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed mb-4">
                    {service.description}
                  </p>

                  {/* Tools Tags */}
                  <div className="flex flex-wrap gap-2">
                    {service.tools.map((tool, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-white/50 text-xs font-medium transition-colors group-hover:border-white/20 group-hover:text-white/70"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  {/* Bottom Progress Bar */}
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: "100%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: i * 0.1 }}
                      className="h-full"
                      style={{ backgroundColor: service.color }}
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Tech Stack Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 relative"
        >
          <div className="text-center mb-8">
            <p className="text-white/60 text-sm mb-2">Technologies I Work With</p>
            <div className="flex items-center justify-center gap-2">
              <GitBranch className="w-4 h-4 text-teal-400" />
              <span className="text-white/40 text-xs">Powered by modern DevOps tools</span>
            </div>
          </div>

          <div className="relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-black to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-black to-transparent z-10" />

            <motion.div
              className="flex gap-8 w-max px-10"
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                duration: 35,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              {["AWS", "Kubernetes", "Terraform", "Docker", "Jenkins", "Ansible", "Prometheus", "Grafana", "GitLab", "Helm", "AWS", "Kubernetes", "Terraform", "Docker"].map((tech, i) => (
                <div
                  key={i}
                  className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white/60 text-sm font-medium whitespace-nowrap hover:border-orange-400/50 hover:text-orange-400 transition-colors"
                >
                  {tech}
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
