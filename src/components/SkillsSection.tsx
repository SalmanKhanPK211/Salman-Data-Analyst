import { motion, useReducedMotion } from "framer-motion";
import { BarChart3, Database, LineChart } from "lucide-react";
import { ExcelIcon, PythonIcon, PandasIcon, PowerBIIcon } from "./TechIcons";
import { ultraSmoothEase, transitionFluidSpring } from "@/lib/animations";

const toolSkills = [
  { name: "Excel", icon: ExcelIcon },
  { name: "Python", icon: PythonIcon },
  { name: "Pandas", icon: PandasIcon },
  { name: "Power BI", icon: PowerBIIcon },
];

const domainSkills = [
  { name: "Data Analysis", icon: BarChart3, color: "text-[#0070F3]" },
  { name: "Data Cleaning", icon: Database, color: "text-[#0084FF]" },
  { name: "Data Visualization", icon: LineChart, color: "text-[#38BDF8]" },
];

const SkillsSection = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="skills" className="py-20 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 lg:px-12">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: ultraSmoothEase }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 text-sm font-bold text-[#0070F3] tracking-wide uppercase">
            <span className="w-5 h-[2px] bg-[#0070F3]" />
            <span>My Skills</span>
            <span className="w-5 h-[2px] bg-[#0070F3]" />
          </div>
        </motion.div>

        {/* Skills Cards Container */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 max-w-5xl mx-auto">
          {/* Tool Skills */}
          {toolSkills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.name}
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 30, filter: "blur(6px)" }
                }
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.08,
                  ease: ultraSmoothEase,
                }}
                whileHover={
                  shouldReduceMotion
                    ? {}
                    : {
                        y: -6,
                        transition: { duration: 0.35, ease: ultraSmoothEase },
                      }
                }
                className="group relative flex flex-col items-center justify-center w-[110px] sm:w-[125px] h-[105px] sm:h-[120px] rounded-2xl bg-white border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:border-blue-400/50 hover:shadow-[0_12px_32px_rgba(0,112,243,0.12)] transition-all duration-400 cursor-default"
              >
                <div className="p-2 transition-transform duration-400 group-hover:scale-112">
                  <Icon size={36} />
                </div>
                <span className="text-xs sm:text-sm font-bold text-[#0B132B] mt-1.5 tracking-tight group-hover:text-[#0070F3] transition-colors duration-300">
                  {skill.name}
                </span>
              </motion.div>
            );
          })}

          {/* Subtle Vertical Divider */}
          <div className="hidden lg:block w-[1px] h-16 bg-slate-200/80 mx-2" />

          {/* Domain Competency Skills */}
          {domainSkills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.name}
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 30, filter: "blur(6px)" }
                }
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: (toolSkills.length + index) * 0.08,
                  ease: ultraSmoothEase,
                }}
                whileHover={
                  shouldReduceMotion
                    ? {}
                    : {
                        y: -6,
                        transition: { duration: 0.35, ease: ultraSmoothEase },
                      }
                }
                className="group relative flex items-center gap-3 px-5 py-4 sm:py-5 rounded-2xl bg-white border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:border-blue-400/50 hover:shadow-[0_12px_32px_rgba(0,112,243,0.12)] transition-all duration-400 cursor-default min-w-[150px]"
              >
                <div className="p-2 rounded-xl bg-blue-50/80 group-hover:scale-112 transition-transform duration-400">
                  <Icon size={20} className={skill.color} />
                </div>
                <span className="text-xs sm:text-sm font-bold text-[#0B132B] tracking-tight group-hover:text-[#0070F3] transition-colors duration-300 whitespace-nowrap">
                  {skill.name}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
