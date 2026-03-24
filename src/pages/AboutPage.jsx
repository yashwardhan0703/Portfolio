import { motion } from "framer-motion";
import {
  FaCode,
  FaRocket,
  FaLaptopCode,
  FaGraduationCap,
  FaBullhorn,
} from "react-icons/fa";
import { Target, Sparkles, TrendingUp } from "lucide-react";

export default function AboutPage({ setCurrentPage }) {
  return (
    <section className="relative bg-black text-white py-24 overflow-hidden min-h-screen pt-32">
      {/* Background Gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-orange-950/10 to-black" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(249,115,22,0.1),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(20,184,166,0.1),transparent_50%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => {
            setCurrentPage("home");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="mb-8 flex items-center gap-2 text-orange-400 hover:text-orange-300 transition group"
        >
          <span className="text-xl group-hover:-translate-x-1 transition-transform">
            ←
          </span>
          Back to Home
        </motion.button>

        {/* Heading */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-block mb-4"
          >
            <span className="text-teal-400 text-sm font-bold tracking-widest uppercase px-4 py-1.5 rounded-full bg-teal-400/10 border border-teal-400/30">
              About Me
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4"
          >
            <span className="text-white">Vishal Dhakad</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-base sm:text-lg bg-gradient-to-r from-orange-400 to-teal-400 bg-clip-text text-transparent font-medium"
          >
            Developer + Digital Marketer
          </motion.p>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            className="h-0.5 w-20 mx-auto rounded-full bg-gradient-to-r from-orange-500 to-teal-500"
          />
        </div>

        {/* About Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-4xl mx-auto mb-12"
        >
          <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-orange-500/10 to-transparent rounded-bl-full" />
            <div className="absolute bottom-0 left-0 w-36 h-36 bg-gradient-to-tr from-teal-500/10 to-transparent rounded-tr-full" />

            <div className="relative space-y-4 text-white/70 leading-relaxed text-sm sm:text-base">
              <p>
                I am a{" "}
                <span className="text-orange-400 font-semibold">
                  dedicated MERN Stack Developer
                </span>{" "}
                and{" "}
                <span className="text-teal-400 font-semibold">
                  Digital Marketer
                </span>{" "}
                passionate about building modern web applications and growing
                businesses through strategic marketing campaigns.
              </p>

              <p>
                With expertise in{" "}
                <span className="text-teal-400 font-medium">MongoDB</span>,{" "}
                <span className="text-orange-400 font-medium">Express.js</span>,{" "}
                <span className="text-teal-400 font-medium">React.js</span>, and{" "}
                <span className="text-orange-400 font-medium">Node.js</span>, I
                create seamless digital experiences. I also run successful{" "}
                <span className="text-teal-400 font-medium">
                  Meta/Facebook Ad Campaigns
                </span>{" "}
                to help businesses reach their target audience.
              </p>

              <p>
                From responsive UIs to secure APIs and full-featured dashboards,
                I focus on clean code and real business results.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Stats/Highlights Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-12">
          {[
            {
              icon: FaCode,
              value: "Full Stack",
              label: "Developer",
              color: "orange",
            },
            {
              icon: FaLaptopCode,
              value: "MERN",
              label: "Specialist",
              color: "teal",
            },
            {
              icon: FaBullhorn,
              value: "Meta Ads",
              label: "Expert",
              color: "orange",
            },
            {
              icon: FaRocket,
              value: "Modern",
              label: "Tech",
              color: "teal",
            },
            {
              icon: FaGraduationCap,
              value: "Continuous",
              label: "Learner",
              color: "orange",
            },
          ].map((stat, index) => {
            const Icon = stat.icon;
            const colorClasses =
              stat.color === "orange"
                ? {
                    icon: "text-orange-400",
                    glow: "bg-[radial-gradient(circle,rgba(249,115,22,0.3),transparent_70%)]",
                    border: "hover:border-orange-400/50",
                  }
                : {
                    icon: "text-teal-400",
                    glow: "bg-[radial-gradient(circle,rgba(20,184,166,0.3),transparent_70%)]",
                    border: "hover:border-teal-400/50",
                  };

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ scale: 1.05, y: -4 }}
                className={`relative p-4 rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 text-center group transition-all ${colorClasses.border}`}
              >
                <div
                  className={`absolute inset-0 rounded-xl ${colorClasses.glow} opacity-0 group-hover:opacity-100 transition`}
                />
                <Icon
                  className={`text-2xl ${colorClasses.icon} mx-auto mb-2`}
                />
                <h3 className="text-base font-bold text-white">{stat.value}</h3>
                <p className="text-white/50 text-xs">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Career Objective */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative p-5 rounded-2xl bg-gradient-to-br from-orange-500/10 via-transparent to-teal-500/10 backdrop-blur-xl border border-white/10"
        >
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500/20 to-teal-500/20 flex items-center justify-center flex-shrink-0">
              <Target className="text-orange-400 w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                <span className="bg-gradient-to-r from-orange-400 to-teal-400 bg-clip-text text-transparent">
                  Career Objective
                </span>
                <Sparkles className="text-orange-400 w-4 h-4" />
              </h3>
              <p className="text-white/70 leading-relaxed text-sm">
                To grow as a professional{" "}
                <span className="text-teal-400 font-medium">
                  Full Stack Developer
                </span>{" "}
                &{" "}
                <span className="text-orange-400 font-medium">
                  Digital Marketer
                </span>{" "}
                by building impactful applications and driving business growth
                through strategic campaigns.
              </p>
            </div>
          </div>
        </motion.div>

        {/* What I Do Section */}
        <div className="grid md:grid-cols-2 gap-5 mt-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-5 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-orange-400/30 transition-colors"
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-orange-400/10 flex items-center justify-center">
                <FaLaptopCode className="text-orange-400 text-sm" />
              </div>
              <h3 className="text-base font-bold text-orange-400">Development</h3>
            </div>
            <ul className="space-y-2 text-white/60 text-sm">
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-orange-400" />
                Responsive User Interfaces
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-orange-400" />
                Secure RESTful APIs
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-orange-400" />
                Dashboards & Admin Panels
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-orange-400" />
                Full Stack MERN Apps
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-5 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-teal-400/30 transition-colors"
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-teal-400/10 flex items-center justify-center">
                <TrendingUp className="text-teal-400 w-4 h-4" />
              </div>
              <h3 className="text-base font-bold text-teal-400">Marketing</h3>
            </div>
            <ul className="space-y-2 text-white/60 text-sm">
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-teal-400" />
                Meta/Facebook Ad Campaigns
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-teal-400" />
                Instagram Marketing
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-teal-400" />
                Lead Generation
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-teal-400" />
                ROI-Focused Campaigns
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
