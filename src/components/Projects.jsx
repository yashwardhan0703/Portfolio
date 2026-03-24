import { motion } from "framer-motion";
import { ExternalLink, Github, Folder } from "lucide-react";

const projects = [
  {
    title: "AWS Cloud Migration",
    category: "Cloud Infrastructure",
    desc: "Migrated legacy infrastructure to AWS with EC2, RDS, S3, and CloudFront achieving 99.99% uptime.",
    tech: ["AWS", "Terraform", "CloudFormation", "Route53"],
    link: "#",
    color: "blue",
  },
  {
    title: "Kubernetes Cluster Setup",
    category: "Container Orchestration",
    desc: "Deployed and managed EKS clusters with auto-scaling, monitoring, and Helm chart deployments.",
    tech: ["Kubernetes", "EKS", "Helm", "Docker"],
    link: "#",
    color: "purple",
  },
  {
    title: "CI/CD Pipeline Automation",
    category: "DevOps Automation",
    desc: "Built end-to-end CI/CD pipelines using GitHub Actions reducing deployment time by 70%.",
    tech: ["GitHub Actions", "Docker", "AWS", "Terraform"],
    link: "#",
    color: "cyan",
  },
  {
    title: "Multi-Cloud Infrastructure",
    category: "Infrastructure as Code",
    desc: "Designed multi-cloud infrastructure with Terraform modules for AWS and Azure environments.",
    tech: ["Terraform", "AWS", "Azure", "Ansible"],
    link: "#",
    color: "blue",
  },
  {
    title: "Monitoring & Observability Stack",
    category: "Monitoring",
    desc: "Implemented Prometheus, Grafana, and ELK stack for comprehensive monitoring and alerting.",
    tech: ["Prometheus", "Grafana", "ELK", "AlertManager"],
    link: "#",
    color: "purple",
  },
  {
    title: "Docker Containerization",
    category: "Containerization",
    desc: "Containerized microservices applications with Docker and orchestrated with Kubernetes.",
    tech: ["Docker", "Kubernetes", "Docker Compose", "Helm"],
    link: "#",
    color: "cyan",
  },
  {
    title: "Jenkins Pipeline Setup",
    category: "CI/CD",
    desc: "Configured Jenkins pipelines for automated build, test, and deployment workflows.",
    tech: ["Jenkins", "Groovy", "Docker", "Git"],
    link: "#",
    color: "blue",
  },
  {
    title: "Serverless Architecture",
    category: "Cloud Native",
    desc: "Built serverless applications using AWS Lambda, API Gateway, and DynamoDB.",
    tech: ["AWS Lambda", "API Gateway", "DynamoDB", "CloudWatch"],
    link: "#",
    color: "purple",
  },
  {
    title: "Ansible Configuration Management",
    category: "Automation",
    desc: "Automated server provisioning and configuration management using Ansible playbooks.",
    tech: ["Ansible", "Linux", "Bash", "AWS"],
    link: "#",
    color: "cyan",
  },
  {
    title: "Security & Compliance Setup",
    category: "DevSecOps",
    desc: "Implemented security best practices with IAM policies, VPC, and security groups.",
    tech: ["AWS IAM", "VPC", "Security Groups", "Compliance"],
    link: "#",
    color: "blue",
  },
  {
    title: "Database Migration & Backup",
    category: "Database",
    desc: "Migrated databases to AWS RDS with automated backups and disaster recovery setup.",
    tech: ["AWS RDS", "PostgreSQL", "MySQL", "Backup"],
    link: "#",
    color: "purple",
  },
  {
    title: "Load Balancer & Auto Scaling",
    category: "High Availability",
    desc: "Configured Application Load Balancers with auto-scaling groups for high availability.",
    tech: ["AWS ALB", "Auto Scaling", "EC2", "CloudWatch"],
    link: "#",
    color: "cyan",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative bg-black text-white py-20 sm:py-24 overflow-hidden"
    >
      {/* Background Gradients */}
      <div className="absolute top-20 left-10 w-72 h-72 sm:w-96 sm:h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
      <div
        className="absolute bottom-20 right-10 w-72 h-72 sm:w-96 sm:h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse"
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
          <span className="text-purple-400 text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-purple-400/10 border border-purple-400/30 shadow-[0_0_15px_rgba(139,92,246,0.2)]">
            Portfolio
          </span>
        </motion.div>

        {/* Main Heading */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent leading-tight">
          Featured{" "}
          <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Projects
          </span>
        </h2>

        {/* Subheading */}
        <p className="text-sm sm:text-base text-white/60 max-w-xl mx-auto leading-relaxed">
          Real-world DevOps projects showcasing cloud infrastructure & automation
        </p>

        {/* Decorative Line */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="h-0.5 w-16 mx-auto mt-6 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500"
        />
      </motion.div>

      {/* Project Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 relative z-10">
        {projects.map((project, i) => {
          const colorClasses =
            project.color === "blue"
              ? {
                  badge: "text-blue-400 bg-blue-400/10 border-blue-400/20",
                  hover: "hover:border-blue-400/40",
                  shadow: "hover:shadow-[0_20px_50px_rgba(59,130,246,0.12)]",
                  glow: "bg-gradient-to-br from-blue-500/5 via-blue-500/5 to-transparent",
                  line: "via-blue-500/50",
                }
              : project.color === "purple"
              ? {
                  badge: "text-purple-400 bg-purple-400/10 border-purple-400/20",
                  hover: "hover:border-purple-400/40",
                  shadow: "hover:shadow-[0_20px_50px_rgba(139,92,246,0.12)]",
                  glow: "bg-gradient-to-br from-purple-500/5 via-purple-500/5 to-transparent",
                  line: "via-purple-500/50",
                }
              : {
                  badge: "text-cyan-400 bg-cyan-400/10 border-cyan-400/20",
                  hover: "hover:border-cyan-400/40",
                  shadow: "hover:shadow-[0_20px_50px_rgba(34,211,238,0.12)]",
                  glow: "bg-gradient-to-br from-cyan-500/5 via-cyan-500/5 to-transparent",
                  line: "via-cyan-500/50",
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
          href="https://github.com/yashwardhan0703"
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
