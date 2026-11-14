import { motion, useReducedMotion } from "framer-motion";
import { GraduationCap, Star, Trophy, ArrowRight } from "lucide-react";
import aboutImg from "@/assets/about-analytics.webp";
import CountUp from "./ui/CountUp";
import { ultraSmoothEase, transitionFluidSpring } from "@/lib/animations";

const stats = [
  {
    icon: GraduationCap,
    value: 3,
    suffix: "+",
    decimals: 0,
    label: "Projects Completed",
  },
  {
    icon: Star,
    value: 3.85,
    suffix: "/4.00",
    decimals: 2,
    label: "Current CGPA",
  },
  {
    icon: Trophy,
    value: 1,
    suffix: "+",
    decimals: 0,
    label: "Research Projects",
  },
];

const AboutSection = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="py-24 bg-[#F8FAFC] relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Analytics / Laptop Image (Slide in from Left with soft blur) */}
          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, x: -55, filter: "blur(8px)" }
            }
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: ultraSmoothEase }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative group w-full max-w-md">
              {/* Subtle background glow */}
              <div className="absolute -inset-2 bg-gradient-to-r from-blue-400/20 to-sky-400/20 rounded-3xl blur-xl opacity-60 group-hover:opacity-90 transition-opacity duration-700" />
              
              <div className="relative rounded-2xl overflow-hidden shadow-[0_12px_35px_rgba(0,112,243,0.1)] border border-blue-100/70 bg-white">
                <img
                  src={aboutImg}
                  alt="Data Analytics Workspace"
                  loading="lazy"
                  decoding="async"
                  width={448}
                  height={355}
                  className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
            </div>
          </motion.div>

          {/* Right Column: About Content (Slide in from Right with soft blur) */}
          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, x: 55, filter: "blur(8px)" }
            }
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, delay: 0.1, ease: ultraSmoothEase }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Tag */}
            <div className="flex items-center gap-2 text-sm font-bold text-[#0070F3] tracking-wide uppercase">
              <span className="w-6 h-[2px] bg-[#0070F3]" />
              <span>About Me</span>
            </div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0B132B] tracking-tight leading-tight">
              Turning Data into <br className="hidden sm:block" />
              Actionable Insights
            </h2>

            {/* Paragraph */}
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-normal max-w-2xl">
              I'm a Computer Science student with strong skills in data analytics, machine learning and IoT. I love working with data to solve real-world problems.
            </p>

            {/* Learn More Button */}
            <div className="pt-1">
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.98 }}
                transition={transitionFluidSpring}
                className="group inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold text-[#0070F3] bg-white border border-[#0070F3] hover:bg-blue-50/70 shadow-sm transition-all duration-300"
              >
                <span>Learn More</span>
                <ArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </motion.a>
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-3 gap-3 sm:gap-6 pt-6 border-t border-slate-200/80">
              {stats.map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 25, filter: "blur(4px)" }}
                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.7,
                      delay: 0.25 + idx * 0.12,
                      ease: ultraSmoothEase,
                    }}
                    className="flex flex-col items-center text-center p-3 sm:p-4 rounded-xl bg-white border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_25px_rgba(0,112,243,0.09)] transition-all duration-400 group"
                  >
                    {/* Icon with smooth fluid spring hover */}
                    <motion.div
                      whileHover={{ scale: 1.2, rotate: 6 }}
                      transition={transitionFluidSpring}
                      className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-blue-50 flex items-center justify-center text-[#0070F3] mb-2 sm:mb-3 group-hover:bg-[#0070F3] group-hover:text-white transition-colors duration-400"
                    >
                      <Icon size={20} className="sm:w-6 sm:h-6" />
                    </motion.div>

                    {/* Animated Number */}
                    <div className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[#0B132B] tracking-tight">
                      <CountUp
                        end={stat.value}
                        decimals={stat.decimals}
                        suffix={stat.suffix}
                        duration={2.2}
                      />
                    </div>

                    {/* Label */}
                    <span className="text-[11px] sm:text-xs font-medium text-slate-500 mt-1 leading-snug">
                      {stat.label}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
