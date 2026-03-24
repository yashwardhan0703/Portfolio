import { motion } from "framer-motion";
import { useState } from "react";

const projects = [
  {
    name: "Yes Courier Services",
    url: "https://www.yescourierservices.com/",
    web: true,
    category: "Logistics",
    desc: "Smart courier tracking with real-time updates",
    tools: ["React", "Node.js", "MongoDB", "Socket.io"]
  },
  {
    name: "Tickvia",
    url: "https://www.tickvia.com",
    web: true,
    app: true,
    category: "Event Manage ment",
    desc: "Seamless event ticketing and QR verification",
    tools: ["React", "Express", "PostgreSQL", "QR Code API"]
  },
  {
    name: "Gharzo",
    url: "https://gharzoreality.com/",
    web: true,
    app: true,
    category: "Real Estate",
    desc: "Property marketplace with virtual tours",
    tools: ["Next.js", "Node.js", "MongoDB", "Three.js"]
  },
  {
    name: "MediScript",
    url: "https://mediscript.in/",
    web: true,
    app: true,
    category: "Healthcare Digital Platform",
    desc: "Healthcare platform for managing prescriptions, patient records, and doctor workflows.",
    tools: ["React", "Node.js", "PostgreSQL", "AWS", ]
  },
  {
    name: "Moyo International",
    url: "https://moyointernational.com/",
    web: true,
    app: true,
    category: "Fitness",
    desc: "Personal fitness tracking and nutrition planning",
    tools: ["React Native", "Node.js", "MongoDB", "Firebase"]
  },
  {
    name: "Tryde",
    url: "https://Tryde.com/",
    web: true,
    app: true,
    category: "Marketplace",
    desc: "Buy, sell, and trade platform for various products",
    tools: ["React", "Node.js", "MongoDB", "AWS", "Redis"]
  },
  {
    name: "The Go Vibe",
    url: "https://thegovibe.com/",
    web: true,
    app: true,
    category: "Social Platform",
    desc: "Community engagement and collaboration hub",
    tools: ["React", "Express", "MongoDB", "Socket.io"]
  },
  {
    name: "Call4Help",
    url: "https://call4help.in/",
    web: true,
    app: true,
    category: "Emergency Services",
    desc: "Real-time emergency response platform",
    tools: ["React Native", "Node.js", "MongoDB", "Google Maps API"]
  },
  {
    name: "Hazari Bagh Market",
    url: "https://Hazaribaghmarket.com/",
    web: true,
    app: true,
    category: "E-Commerce",
    desc: "Local marketplace connecting vendors and customers",
    tools: ["React", "Node.js", "MongoDB", "Stripe"]
  },
  {
    name: "Yatra Buddy (HRTC Tours)",
    url: "https://hrtctours.com/",
    web: true,
    app: true,
    category: "Travel Tech",
    desc: "AI-powered travel planning companion",
    tools: ["Next.js", "Python", "PostgreSQL", "OpenAI API"]
  },
  {
    name: "Draze India",
    url: "https://www.drazeindia.com",
    web: true,
    app: true,
    category: "E-Commerce",
    desc: "Fashion marketplace with AI recommendations",
    tools: ["React", "Node.js", "MongoDB", "TensorFlow"]
  },
  {
    name: "Dhanvi Drivers",
    url: "https://dhanvidrivers.com/",
    web: true,
    app: true,
    category: "Finance",
    desc: "Financial management and investment tracking",
    tools: ["React", "Express", "PostgreSQL", "Chart.js"]
  },
  {
    name: "Sharda Solutions",
    url: "https://www.shardasolutions.com/",
    web: true,
    category: "Business Solutions",
    desc: "Enterprise resource planning and solutions",
    tools: ["React", "Node.js", "PostgreSQL", "AWS"]
  },
  {
    name: "The Go Cab",
    url: "https://thegocab.com",
    web: true,
    app: true,
    category: "Transportation",
    desc: "Ride-hailing service with real-time tracking",
    tools: ["React Native", "Node.js", "MongoDB", "Google Maps API"]
  },
  {
    name: "NearProp",
    url: "https://nearprop.com/",
    web: true,
    app: true,
    category: "Real Estate",
    desc: "Property marketplace with virtual tours",
    tools: ["Next.js", "Node.js", "MongoDB", "Three.js"]
  },
];

const ITEMS_PER_PAGE = 8;

export default function Projects() {
  const [page, setPage] = useState(1);

  const totalPages = Math.ceil(projects.length / ITEMS_PER_PAGE);
  const start = (page - 1) * ITEMS_PER_PAGE;
  const visible = projects.slice(start, start + ITEMS_PER_PAGE);

  return (
    <section id="projects" className="bg-black text-white py-20">
      {/* Section Title */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16 max-w-4xl mx-auto px-6"
      >
        <span className="text-cyan-400 text-sm font-bold tracking-widest uppercase mb-4 block">
          Portfolio
        </span>
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
          Transforming Ideas Into{" "}
          <span className="text-cyan-400">Digital Reality</span>
        </h2>
        <p className="text-white/60 max-w-2xl mx-auto">
          We've partnered with ambitious brands and startups to craft cutting-edge digital solutions that drive growth and innovation across industries.
        </p>
      </motion.div>

      {/* Project Cards */}
      <div className="max-w-7xl mx-auto px-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 mb-12">
        {visible.map((project, i) => (
          <ProjectCard key={i} project={project} index={i} />
        ))}
      </div>

      {/* Pagination */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex flex-col items-center gap-4"
      >
        <div className="flex gap-2 flex-wrap">
          {/* Previous Button */}
          <motion.button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            whileHover={page !== 1 ? { scale: 1.05 } : {}}
            whileTap={page !== 1 ? { scale: 0.95 } : {}}
            className={`px-4 py-2 rounded-lg font-semibold text-sm border ${
              page === 1
                ? "bg-white/5 text-white/30 border-white/5 cursor-not-allowed"
                : "bg-white/5 text-white/80 border-white/10 hover:bg-white/10"
            }`}
          >
            Previous
          </motion.button>

          {/* Page Numbers */}
          {Array.from({ length: totalPages }).map((_, i) => (
            <motion.button
              key={i}
              onClick={() => setPage(i + 1)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className={`min-w-[40px] h-10 px-3 rounded-lg font-bold text-sm ${
                page === i + 1
                  ? "bg-cyan-500 text-white"
                  : "bg-white/5 text-white/80 hover:bg-white/10"
              }`}
            >
              {i + 1}
            </motion.button>
          ))}

          {/* Next Button */}
          <motion.button
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            whileHover={page !== totalPages ? { scale: 1.05 } : {}}
            whileTap={page !== totalPages ? { scale: 0.95 } : {}}
            className={`px-4 py-2 rounded-lg font-semibold text-sm border ${
              page === totalPages
                ? "bg-white/5 text-white/30 border-white/5 cursor-not-allowed"
                : "bg-white/5 text-white/80 border-white/10 hover:bg-white/10"
            }`}
          >
            Next
          </motion.button>
        </div>

        <p className="text-white/50 text-sm">
          Page <span className="text-cyan-400 font-bold">{page}</span> of{" "}
          <span className="text-cyan-400 font-bold">{totalPages}</span>
        </p>
      </motion.div>
    </section>
  );
}

function ProjectCard({ project, index }) {
  return (
    <motion.a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="block bg-white/5 border border-white/10 rounded-xl p-5 hover:border-cyan-400/50 transition-colors h-full"
    >
      {/* Platform Badges */}
      <div className="flex gap-1 mb-3">
        {project.web && (
          <span className="px-2 py-0.5 text-xs font-bold bg-cyan-500 text-white rounded">
            WEB
          </span>
        )}
        {project.app && (
          <span className="px-2 py-0.5 text-xs font-bold bg-blue-500 text-white rounded">
            APP
          </span>
        )}
      </div>

      {/* Category */}
      <span className="text-xs font-bold text-cyan-400 uppercase">
        {project.category}
      </span>

      {/* Title */}
      <h3 className="text-lg font-bold text-white mt-1 mb-2">
        {project.name}
      </h3>

      {/* Description */}
      <p className="text-sm text-white/60 mb-4">
        {project.desc}
      </p>

      {/* Tools */}
      <div className="flex flex-wrap gap-1">
        {project.tools?.map((tool, idx) => (
          <span
            key={idx}
            className="text-xs text-blue-300 bg-blue-500/10 px-2 py-0.5 rounded"
          >
            {tool}
          </span>
        ))}
      </div>
    </motion.a>
  );
}
