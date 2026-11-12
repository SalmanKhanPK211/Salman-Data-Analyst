import { motion, useReducedMotion } from "framer-motion";
import { Download, ArrowRight } from "lucide-react";
import salmanPortrait from "@/assets/salman-portrait.png";
import { ExcelIcon, PythonIcon, PowerBIIcon } from "./TechIcons";

const floatingBadges = [
  {
    icon: ExcelIcon,
    name: "Excel",
    detail: "(Advanced)",
    delay: 0.7,
    yOffset: [0, -8, 0],
    duration: 5,
  },
  {
    icon: PythonIcon,
    name: "Python",
    detail: "(Pandas, NumPy)",
    delay: 0.85,
    yOffset: [-4, 6, -4],
    duration: 5.5,
  },
  {
    icon: PowerBIIcon,
    name: "Power BI",
    detail: "(Dashboards)",
    delay: 1.0,
    yOffset: [2, -7, 2],
    duration: 6,
  },
];

const HeroSection = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative min-h-[92vh] lg:min-h-screen flex items-center pt-28 pb-16 lg:py-0 overflow-hidden bg-gradient-to-b from-[#061129] via-[#071536] to-[#0A1A3D]"
    >
      {/* Background Ambient Glow & Wave Graphics */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {/* Glow Spheres */}
        <motion.div
          animate={
            shouldReduceMotion
              ? {}
              : {
                  scale: [1, 1.12, 1],
                  opacity: [0.25, 0.38, 0.25],
                }
          }
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-32 -left-32 w-[550px] h-[550px] rounded-full bg-blue-600/20 blur-[130px]"
        />
        <motion.div
          animate={
            shouldReduceMotion
              ? {}
              : {
                  scale: [1, 1.18, 1],
                  opacity: [0.2, 0.35, 0.2],
                }
          }
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-1/4 right-0 w-[600px] h-[600px] rounded-full bg-sky-500/15 blur-[150px]"
        />
        <div className="absolute -bottom-20 left-1/3 w-[500px] h-[350px] rounded-full bg-blue-700/15 blur-[120px]" />

        {/* Subtle Background Watermark Graphic - Ascending Bar Chart Vectors */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.12 }}
          transition={{ duration: 1.5, delay: 0.3 }}
          className="absolute right-1/4 top-1/3 -translate-y-1/2 hidden lg:flex items-end gap-3.5 h-64 pointer-events-none"
        >
          <div className="w-5 h-20 rounded-t bg-gradient-to-t from-blue-400 to-transparent" />
          <div className="w-5 h-28 rounded-t bg-gradient-to-t from-blue-400 to-transparent" />
          <div className="w-5 h-40 rounded-t bg-gradient-to-t from-blue-400 to-transparent" />
          <div className="w-5 h-48 rounded-t bg-gradient-to-t from-blue-400 to-transparent" />
          <div className="w-5 h-60 rounded-t bg-gradient-to-t from-sky-400 to-transparent" />
          <div className="w-5 h-72 rounded-t bg-gradient-to-t from-sky-400 to-transparent" />
        </motion.div>

        {/* Curved wave lines */}
        <svg
          className="absolute inset-0 w-full h-full opacity-15 stroke-sky-400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M-100 400 C 200 200, 500 500, 1200 150"
            strokeWidth="1.5"
            strokeDasharray="4 6"
          />
          <path
            d="M-50 450 C 250 250, 550 550, 1250 200"
            strokeWidth="1"
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 md:px-8 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left Text Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Greeting */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="text-slate-300 text-lg md:text-xl font-medium tracking-wide">
                Hi, I'm
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1]"
            >
              Salman{" "}
              <span className="text-[#0084FF] drop-shadow-[0_0_30px_rgba(0,132,255,0.45)]">
                Khan
              </span>
            </motion.h1>

            {/* Professional Title */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="text-lg sm:text-xl md:text-2xl font-semibold text-slate-200 tracking-wide"
            >
              Data Analyst | Excel | Python | Power BI
            </motion.p>

            {/* Introduction Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="text-slate-300 text-base md:text-lg max-w-xl leading-relaxed font-normal"
            >
              I transform raw data into meaningful insights through data cleaning, analysis and interactive dashboards.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              {/* View My Projects Button */}
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.98 }}
                className="group relative inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-white bg-[#0070F3] hover:bg-[#0084FF] shadow-[0_4px_20px_rgba(0,112,243,0.4)] hover:shadow-[0_0_30px_rgba(0,132,255,0.65)] transition-all duration-300"
              >
                <span>View My Projects</span>
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </motion.a>

              {/* Download CV Button */}
              <motion.a
                href="/Salman_Khan_CV.pdf"
                download="Salman_Khan_CV.pdf"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.98 }}
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-slate-200 bg-[#0B1736]/80 hover:bg-[#102250] border border-slate-600/70 hover:border-sky-400/60 shadow-lg hover:shadow-[0_0_20px_rgba(56,189,248,0.25)] transition-all duration-300"
              >
                <span>Download CV</span>
                <Download
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-y-0.5 text-slate-300 group-hover:text-sky-400"
                />
              </motion.a>
            </motion.div>
          </div>

          {/* Right Hero Visual: Salman Khan Portrait + Floating Tech Badges */}
          <div className="lg:col-span-5 relative flex justify-center items-center mt-6 lg:mt-0">
            {/* Background Organic Electric-Blue Backdrop Shape */}
            <div className="relative">
              {/* Electric blue backdrop curve */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[360px] h-[340px] sm:h-[400px] rounded-[45%_55%_60%_40%/50%_45%_55%_50%] bg-gradient-to-tr from-[#0062E0] via-[#0084FF] to-[#38BDF8] opacity-90 blur-[1px] shadow-[0_0_70px_rgba(0,132,255,0.55)]" />

              {/* Salman Khan Portrait with Entrance & Continuous Float */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10"
              >
                <motion.div
                  animate={
                    shouldReduceMotion
                      ? {}
                      : {
                          y: [-8, 8, -8],
                        }
                  }
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="relative"
                >
                  <img
                    src={salmanPortrait}
                    alt="Salman Khan - Data Analyst"
                    className="w-[280px] sm:w-[320px] md:w-[350px] object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)] select-none pointer-events-none"
                    loading="eager"
                  />
                </motion.div>
              </motion.div>

              {/* Floating Badges to the Right */}
              <div className="absolute -right-4 sm:-right-8 top-12 sm:top-16 z-20 flex flex-col gap-3.5">
                {floatingBadges.map((badge) => {
                  const Icon = badge.icon;
                  return (
                    <motion.div
                      key={badge.name}
                      initial={{ opacity: 0, x: 30 }}
                      animate={{
                        opacity: 1,
                        x: 0,
                      }}
                      transition={{
                        duration: 0.6,
                        delay: badge.delay,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <motion.div
                        animate={
                          shouldReduceMotion
                            ? {}
                            : {
                                y: badge.yOffset,
                              }
                        }
                        transition={{
                          duration: badge.duration,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        whileHover={{ scale: 1.08 }}
                        className="flex items-center gap-3 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-xl bg-[#081533]/90 backdrop-blur-md border border-slate-700/70 hover:border-blue-400/60 shadow-[0_8px_25px_rgba(0,0,0,0.4)] hover:shadow-[0_0_20px_rgba(0,132,255,0.4)] transition-all duration-300 cursor-default group"
                      >
                        <div className="p-1 rounded-lg bg-black/30 group-hover:scale-110 transition-transform">
                          <Icon size={24} />
                        </div>
                        <div className="flex flex-col text-left">
                          <span className="text-xs sm:text-sm font-bold text-white tracking-tight">
                            {badge.name}
                          </span>
                          <span className="text-[10px] sm:text-xs text-slate-400 font-medium">
                            {badge.detail}
                          </span>
                        </div>
                      </motion.div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom transition curve into About section */}
      <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-[#F8FAFC] to-transparent pointer-events-none" />
    </section>
  );
};

export default HeroSection;
