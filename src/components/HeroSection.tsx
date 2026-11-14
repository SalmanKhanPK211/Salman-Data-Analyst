import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import { Download, ArrowRight } from "lucide-react";
import salmanPortrait from "@/assets/salman-portrait-new.webp";
import { ExcelIcon, PythonIcon, PowerBIIcon } from "./TechIcons";
import { ultraSmoothEase, transitionFluidSpring } from "@/lib/animations";

const floatingBadges = [
  {
    icon: ExcelIcon,
    name: "Excel",
    detail: "(Advanced)",
    delay: 0.65,
    yOffset: [0, -8, 0],
    duration: 5.2,
  },
  {
    icon: PythonIcon,
    name: "Python",
    detail: "(Pandas, NumPy)",
    delay: 0.8,
    yOffset: [-5, 7, -5],
    duration: 5.8,
  },
  {
    icon: PowerBIIcon,
    name: "Power BI",
    detail: "(Dashboards)",
    delay: 0.95,
    yOffset: [3, -8, 3],
    duration: 6.4,
  },
];

const HeroSection = () => {
  const shouldReduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);

  // Mouse parallax motion values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for mouse parallax (soft, luxurious feel)
  const springConfig = { stiffness: 120, damping: 25, mass: 0.5 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  // Parallax transforms for portrait and badges
  const portraitX = useTransform(smoothMouseX, [-300, 300], [-8, 8]);
  const portraitY = useTransform(smoothMouseY, [-300, 300], [-8, 8]);
  const backdropX = useTransform(smoothMouseX, [-300, 300], [12, -12]);
  const backdropY = useTransform(smoothMouseY, [-300, 300], [12, -12]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (shouldReduceMotion || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      ref={heroRef}
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[92vh] lg:min-h-screen flex items-center pt-28 pb-16 lg:py-0 overflow-hidden bg-gradient-to-b from-[#061129] via-[#071536] to-[#0A1A3D]"
    >
      {/* Background Ambient Glow & Wave Graphics */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {/* Pulsing ambient glow spheres */}
        <motion.div
          animate={
            shouldReduceMotion
              ? {}
              : {
                  scale: [1, 1.15, 1],
                  opacity: [0.22, 0.35, 0.22],
                }
          }
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-32 -left-32 w-[580px] h-[580px] rounded-full bg-blue-600/20 blur-[140px]"
        />
        <motion.div
          animate={
            shouldReduceMotion
              ? {}
              : {
                  scale: [1, 1.2, 1],
                  opacity: [0.18, 0.32, 0.18],
                }
          }
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          className="absolute top-1/4 right-0 w-[620px] h-[620px] rounded-full bg-sky-500/15 blur-[160px]"
        />
        <div className="absolute -bottom-20 left-1/3 w-[520px] h-[360px] rounded-full bg-blue-700/15 blur-[130px]" />

        {/* Subtle Watermark Graphic - Ascending Bar Chart Vectors */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.12 }}
          transition={{ duration: 1.8, delay: 0.3, ease: ultraSmoothEase }}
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

      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-8 xl:px-12 relative z-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-6 xl:gap-8 items-center">
          {/* Left Text Content */}
          <div className="lg:col-span-6 space-y-6 text-left">
            {/* Greeting with soft blur reveal */}
            <motion.div
              initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, ease: ultraSmoothEase }}
            >
              <span className="text-slate-300 text-lg md:text-xl font-medium tracking-wide">
                Hi, I'm
              </span>
            </motion.div>

            {/* Name with subtle blur & glow reveal */}
            <motion.h1
              initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.8, delay: 0.1, ease: ultraSmoothEase }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1]"
            >
              Salman{" "}
              <span className="text-[#0084FF] drop-shadow-[0_0_35px_rgba(0,132,255,0.5)]">
                Khan
              </span>
            </motion.h1>

            {/* Professional Title */}
            <motion.p
              initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.75, delay: 0.22, ease: ultraSmoothEase }}
              className="text-lg sm:text-xl md:text-2xl font-semibold text-slate-200 tracking-wide"
            >
              Data Analyst | Excel | Python | Power BI
            </motion.p>

            {/* Introduction Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 22, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.8, delay: 0.32, ease: ultraSmoothEase }}
              className="text-slate-300 text-base md:text-lg max-w-xl leading-relaxed font-normal"
            >
              I transform raw data into meaningful insights through data cleaning, analysis and interactive dashboards.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 22, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.8, delay: 0.42, ease: ultraSmoothEase }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              {/* View My Projects Button */}
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.98 }}
                transition={transitionFluidSpring}
                className="group relative inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-white bg-[#0070F3] hover:bg-[#0084FF] shadow-[0_4px_20px_rgba(0,112,243,0.4)] hover:shadow-[0_0_35px_rgba(0,132,255,0.7)] transition-all duration-300 cursor-pointer"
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
                transition={transitionFluidSpring}
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-slate-200 bg-[#0B1736]/80 hover:bg-[#102250] border border-slate-600/70 hover:border-sky-400/60 shadow-lg hover:shadow-[0_0_25px_rgba(56,189,248,0.3)] transition-all duration-300 cursor-pointer"
              >
                <span>Download CV</span>
                <Download
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-y-0.5 text-slate-300 group-hover:text-sky-400"
                />
              </motion.a>
            </motion.div>
          </div>

          {/* Right Hero Visual: Salman Khan Portrait + Floating Tech Badges with Mouse Parallax */}
          <div className="lg:col-span-6 relative flex flex-col justify-center items-center mt-6 lg:mt-0">
            {/* Visual Container bounding portrait and floating badges with comfortable padding */}
            <div className="relative w-full max-w-[460px] sm:max-w-[490px] flex flex-col sm:flex-row items-center justify-center sm:justify-start">
              {/* Electric blue backdrop shape with soft opposite parallax */}
              <motion.div
                style={shouldReduceMotion ? {} : { x: backdropX, y: backdropY }}
                className="absolute top-[48%] left-1/2 sm:left-[35%] -translate-x-1/2 -translate-y-1/2 w-[270px] sm:w-[320px] h-[320px] sm:h-[390px] rounded-[45%_55%_60%_40%/50%_45%_55%_50%] bg-gradient-to-tr from-[#0062E0] via-[#0084FF] to-[#38BDF8] opacity-90 blur-[1px] shadow-[0_0_70px_rgba(0,132,255,0.6)] pointer-events-none"
              />

              {/* Salman Khan Portrait with Entrance & Compound Sinusoidal Floating Animation */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, filter: "blur(8px)" }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  filter: "blur(0px)",
                }}
                transition={{ duration: 0.9, delay: 0.25, ease: ultraSmoothEase }}
                style={shouldReduceMotion ? {} : { x: portraitX, y: portraitY }}
                className="relative z-10 flex-none"
              >
                <motion.div
                  animate={
                    shouldReduceMotion
                      ? {}
                      : {
                          y: [-7, 7, -7],
                          rotate: [-0.4, 0.4, -0.4],
                        }
                  }
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="relative flex justify-center items-end"
                >
                  <img
                    src={salmanPortrait}
                    alt="Salman Khan - Data Analyst"
                    fetchPriority="high"
                    loading="eager"
                    decoding="async"
                    width={310}
                    height={465}
                    className="w-[250px] sm:w-[270px] md:w-[290px] lg:w-[310px] h-auto max-h-[490px] object-contain drop-shadow-[0_20px_45px_rgba(0,0,0,0.55)] select-none pointer-events-none"
                  />
                </motion.div>
              </motion.div>

              {/* Desktop/Tablet Floating Badges - Positioned to the right of Salman with ample padding from viewport edge */}
              <div className="absolute right-0 sm:right-1 md:right-2 top-8 sm:top-10 z-20 hidden sm:flex flex-col gap-3.5">
                {floatingBadges.map((badge) => {
                  const Icon = badge.icon;
                  return (
                    <motion.div
                      key={badge.name}
                      initial={{ opacity: 0, x: 25, filter: "blur(6px)" }}
                      animate={{
                        opacity: 1,
                        x: 0,
                        filter: "blur(0px)",
                      }}
                      transition={{
                        duration: 0.7,
                        delay: badge.delay,
                        ease: ultraSmoothEase,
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
                        className="flex items-center gap-3 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-xl bg-[#081533]/90 backdrop-blur-md border border-slate-700/70 hover:border-blue-400/60 shadow-[0_8px_25px_rgba(0,0,0,0.4)] hover:shadow-[0_0_22px_rgba(0,132,255,0.45)] transition-all duration-300 cursor-default group"
                      >
                        <div className="p-1 rounded-lg bg-black/30 group-hover:scale-110 transition-transform duration-300">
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

            {/* Mobile-only Tech Badges Row (Below portrait, never covering your suit) */}
            <div className="flex sm:hidden items-center justify-center gap-2 mt-5 z-20 w-full px-2">
              {floatingBadges.map((badge) => {
                const Icon = badge.icon;
                return (
                  <div
                    key={badge.name}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl bg-[#081533]/90 backdrop-blur-md border border-slate-700/70 shadow-md"
                  >
                    <Icon size={16} />
                    <span className="text-xs font-semibold text-white">{badge.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom subtle transition into light section */}
      <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-[#F8FAFC] to-transparent pointer-events-none" />
    </section>
  );
};

export default HeroSection;
