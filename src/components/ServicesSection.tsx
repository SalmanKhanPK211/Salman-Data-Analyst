import { motion, useReducedMotion } from "framer-motion";
import { Sparkles, BarChart3, LayoutDashboard, ArrowRight } from "lucide-react";
import { ultraSmoothEase, transitionFluidSpring } from "@/lib/animations";

const services = [
  {
    icon: Sparkles,
    title: "Data Cleaning & Preparation",
    desc: "Clean and preprocess your data with Excel or Python.",
    highlights: ["Missing value imputation", "Duplicate elimination", "Format standardization"],
  },
  {
    icon: BarChart3,
    title: "Data Analysis & Insights",
    desc: "Find trends and generate meaningful insights.",
    highlights: ["Exploratory Data Analysis", "KPI & Trend analysis", "Statistical hypothesis testing"],
  },
  {
    icon: LayoutDashboard,
    title: "Power BI Dashboards",
    desc: "Create interactive dashboards for better decision making.",
    highlights: ["Dynamic interactive charts", "DAX calculations", "Executive business metrics"],
  },
];

const ServicesSection = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="services" className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 lg:px-12">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: ultraSmoothEase }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 text-sm font-bold text-[#0070F3] tracking-wide uppercase mb-2">
            <span className="w-5 h-[2px] bg-[#0070F3]" />
            <span>My Services</span>
            <span className="w-5 h-[2px] bg-[#0070F3]" />
          </div>
          <p className="text-slate-600 text-sm sm:text-base font-normal max-w-xl mx-auto">
            What I Offer
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 35, filter: "blur(6px)" }
                }
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.12,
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
                className="group relative flex flex-col p-8 rounded-2xl bg-white border border-slate-100 shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:border-blue-300/60 hover:shadow-[0_16px_40px_rgba(0,112,243,0.1)] transition-all duration-400"
              >
                {/* Service Icon with Smooth Scale Animation on Hover */}
                <div className="w-14 h-14 rounded-2xl bg-blue-50/90 text-[#0070F3] flex items-center justify-center mb-6 group-hover:bg-[#0070F3] group-hover:text-white group-hover:scale-110 shadow-sm transition-all duration-400">
                  <Icon size={26} />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-[#0B132B] mb-3 tracking-tight group-hover:text-[#0070F3] transition-colors duration-300">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-1">
                  {service.desc}
                </p>

                {/* Bullet Highlights */}
                <ul className="space-y-1.5 mb-6 text-xs text-slate-500">
                  {service.highlights.map((h, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Link */}
                <div className="pt-4 border-t border-slate-100">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#0070F3] group-hover:text-[#0051B3] uppercase tracking-wider transition-colors duration-200"
                  >
                    <span>Get Started</span>
                    <ArrowRight
                      size={14}
                      className="transition-transform duration-300 group-hover:translate-x-1.5"
                    />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
