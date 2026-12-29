import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight, X, ExternalLink, CheckCircle2, Github, Globe, Sparkles, Images } from "lucide-react";
import projectExcel from "@/assets/project-excel.webp";
import projectPowerBI from "@/assets/project-powerbi.webp";
import projectPython from "@/assets/project-python.webp";
import projectWaterAngel from "@/assets/project-waterangel.webp";
import waterAngelFeatures from "@/assets/water-angel/features.webp";
import waterAngelHardware from "@/assets/water-angel/hardware.webp";
import waterAngelHome from "@/assets/water-angel/pwa-home.webp";
import waterAngelAnalytics from "@/assets/water-angel/pwa-analytics.webp";
import waterAngelControl from "@/assets/water-angel/pwa-control.webp";
import waterAngelAlerts from "@/assets/water-angel/pwa-alerts.webp";
import projectResearchPilot from "@/assets/project-researchpilot.webp";
import projectDawaCard from "@/assets/project-dawacard.webp";
import projectUosGpa from "@/assets/project-uosgpa.webp";
import { ultraSmoothEase } from "@/lib/animations";

export type ProjectGalleryItem = {
  src: string;
  caption: string;
};

export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  gallery?: ProjectGalleryItem[];
  tags: string[];
  metrics: string[];
  keyHighlights: string[];
  liveUrl?: string;
  githubUrl?: string;
  badge?: string;
};

const projectsData: Project[] = [
  {
    id: "water-angel",
    title: "Water Angel – Smart IoT Water Management",
    category: "IoT & Smart Analytics",
    description: "Autonomous, offline-first IoT water monitoring and management system with predictive consumption analytics.",
    image: projectWaterAngel,
    gallery: [
      { src: projectWaterAngel, caption: "System Overview" },
      { src: waterAngelHardware, caption: "ESP32 & TDS Circuit" },
      { src: waterAngelFeatures, caption: "Traditional vs Smart" },
      { src: waterAngelHome, caption: "PWA Tank Monitor" },
      { src: waterAngelAnalytics, caption: "PWA Analytics" },
      { src: waterAngelControl, caption: "Auto Pump Control" },
      { src: waterAngelAlerts, caption: "Leak & TDS Alerts" },
    ],
    tags: ["IoT", "ESP32", "FreeRTOS", "Machine Learning", "PWA", "Supabase"],
    metrics: ["Real-time Tank Level", "TDS Quality Sensor", "Autonomous Pump Logic", "Weekly ML Forecast"],
    keyHighlights: [
      "Engineered dual-core ESP32 FreeRTOS firmware with ultrasonic tank level telemetry and automated relay pump protection.",
      "Built an offline-first Progressive Web App (PWA) with Supabase real-time cloud data synchronization.",
      "Integrated weekly ML time-series forecasting and SHAP explainability models for proactive water conservation.",
    ],
    liveUrl: "https://water-angel.vercel.app",
    githubUrl: "https://github.com/SalmanKhanPK211/Water_Angel",
    badge: "Featured IoT System",
  },
  {
    id: "research-pilot",
    title: "ResearchPilot AI – Scientific Literature Copilot",
    category: "Generative & Agentic AI",
    description: "AI-powered academic research assistant helping researchers understand complex scientific papers 10× faster.",
    image: projectResearchPilot,
    tags: ["Generative AI", "Gemini 1.5", "React", "TypeScript", "Semantic Search", "Supabase"],
    metrics: ["10× Faster Comprehension", "Multi-Paper Syntheses", "Automated Citations (BibTeX/APA)"],
    keyHighlights: [
      "Engineered conversational AI research assistant powered by Google Gemini 1.5 Flash / Pro models.",
      "Automated structured paper summarization, key contribution extraction, and research gap identification.",
      "Implemented instant multi-format citation export (BibTeX, APA, MLA) and comparative paper matrix analysis.",
    ],
    liveUrl: "https://paper-clarity-ai.lovable.app",
    githubUrl: "https://github.com/SalmanKhanPK211/ResearchPiolot_AI",
    badge: "AI Platform",
  },
  {
    id: "dawacard-lite",
    title: "DawaCard Lite – AI Health & Medication Card",
    category: "Healthcare & AI",
    description: "Portable bilingual (English & Urdu) health summary, AI prescription reader, and offline emergency QR card.",
    image: projectDawaCard,
    tags: ["React", "TypeScript", "Gemini AI", "Supabase", "IndexedDB", "Tailwind CSS"],
    metrics: ["EN / اردو Bilingual", "AI Prescription Reader", "Offline Emergency QR"],
    keyHighlights: [
      "Built a local-first medication & allergy record manager backed by IndexedDB with optional Supabase cloud sync.",
      "Integrated Google Gemini AI prescription scanning with mandatory human verification before saving candidate fields.",
      "Engineered an offline Emergency QR health pass for EMTs, 4-box daily pill schedule, and A4 print-to-PDF summary.",
    ],
    liveUrl: "https://dawa-card-lite.vercel.app",
    githubUrl: "https://github.com/SalmanKhanPK211/DawaCard-Lite",
    badge: "Healthcare AI MVP",
  },
  {
    id: "uoswabi-gpa",
    title: "UOSWABI GPA/CGPA Calculator",
    category: "EdTech & Full-Stack",
    description: "Official University of Swabi GPA & cumulative CGPA tracker with AI academic insights and PDF/Excel export.",
    image: projectUosGpa,
    tags: ["TanStack Start", "React", "TypeScript", "Supabase", "Recharts", "jsPDF"],
    metrics: ["Auto CGPA Tracking", "AI Study Insights", "PDF & Excel Export"],
    keyHighlights: [
      "Engineered an academic GPA/CGPA calculator implementing University of Swabi grading rules and department catalogs.",
      "Built interactive Recharts semester GPA & CGPA trend visualizations alongside AI-powered performance insights.",
      "Added jsPDF grade report generation, XLSX subject import/export, and persistent semester history via Supabase.",
    ],
    liveUrl: "https://uoswabi-gpa-calculator.lovable.app",
    githubUrl: "https://github.com/SalmanKhanPK211/UOS-GPA-CALCULATOR",
    badge: "Live Campus Tool",
  },
  {
    id: "sales-dashboard",
    title: "Sales Performance Dashboard",
    category: "Power BI",
    description: "Interactive Power BI dashboard for business analytics and executive revenue intelligence.",
    image: projectPowerBI,
    tags: ["Power BI", "DAX", "Data Modeling", "KPI Tracking", "Interactive Filters"],
    metrics: ["$2.4M Analyzed", "15+ Interactive Visuals", "Real-time Filtering"],
    keyHighlights: [
      "Designed star-schema relational data model connecting sales, customers, and territory tables.",
      "Formulated complex DAX measures for Year-over-Year (YoY) revenue and gross margin trends.",
      "Implemented drill-through pages for executive-level and category-level deep dives.",
    ],
  },
  {
    id: "eda-python",
    title: "Exploratory Data Analysis (EDA)",
    category: "Python & Pandas",
    description: "Statistical exploratory data analysis and hypothesis testing using Python and Pandas.",
    image: projectPython,
    tags: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
    metrics: ["99.2% Statistical Confidence", "25+ Key Hypotheses Tested", "Jupyter Notebook"],
    keyHighlights: [
      "Executed comprehensive exploratory data analysis discovering non-linear user purchase correlations.",
      "Handled extreme outliers using IQR interquartile range filtering and robust normalization.",
      "Generated publication-grade distribution plots, correlation heatmaps, and trend projections.",
    ],
  },
  {
    id: "excel-cleaning",
    title: "Excel Data Cleaning & Reporting",
    category: "Microsoft Excel",
    description: "Clean and organize messy data with automated formulas, pivot architectures, and summary reports.",
    image: projectExcel,
    tags: ["Excel", "Data Cleaning", "Pivot Tables", "VLOOKUP", "Summary Reports"],
    metrics: ["10,000+ Raw Rows Cleaned", "100% Data Integrity", "Automated Formulas"],
    keyHighlights: [
      "Removed nulls, duplicates, and inconsistent date/text formats across multi-sheet workbooks.",
      "Engineered automated pivot table reports with dynamic conditional formatting.",
      "Streamlined monthly business reporting turnaround time by over 45%.",
    ],
  },
];

const ProjectsSection = () => {
  const shouldReduceMotion = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeImage, setActiveImage] = useState<string>("");

  useEffect(() => {
    if (selectedProject) {
      setActiveImage(selectedProject.image);
    }
  }, [selectedProject]);

  return (
    <section id="projects" className="py-24 bg-[#F8FAFC] relative overflow-hidden">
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
            <span>Featured Projects</span>
            <span className="w-5 h-[2px] bg-[#0070F3]" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B132B] tracking-tight">
            Real-World Analytics & AI Engineering
          </h2>
          <p className="text-slate-600 text-sm sm:text-base font-normal max-w-xl mx-auto mt-3">
            Real-world projects showcasing data analysis, machine learning models, and full-stack AI applications
          </p>
        </motion.div>

        {/* Project Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {projectsData.map((project, index) => (
            <motion.div
              key={project.id}
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 35, filter: "blur(6px)" }
              }
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                delay: index * 0.1,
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
              className="group relative flex flex-col rounded-2xl bg-white border border-slate-100 shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:border-blue-300/60 hover:shadow-[0_16px_40px_rgba(0,112,243,0.12)] transition-all duration-400 overflow-hidden cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              {/* Thumbnail with smooth hover zoom */}
              <div className="relative w-full h-48 sm:h-52 overflow-hidden bg-slate-900">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top transform transition-transform duration-700 ease-out group-hover:scale-106"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 group-hover:opacity-35 transition-opacity duration-500" />
                
                {project.badge && (
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-md text-[10px] font-bold bg-[#0070F3] text-white shadow-sm flex items-center gap-1">
                      <Sparkles size={11} /> {project.badge}
                    </span>
                  </div>
                )}

                {project.gallery && project.gallery.length > 1 && (
                  <div className="absolute bottom-3 right-3">
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-black/65 backdrop-blur-sm text-white flex items-center gap-1">
                      <Images size={11} /> {project.gallery.length} Visuals
                    </span>
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="flex-1 flex flex-col p-6">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#0070F3] mb-1">
                  {project.category}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-[#0B132B] mb-2 tracking-tight group-hover:text-[#0070F3] transition-colors duration-300 line-clamp-1">
                  {project.title}
                </h3>

                <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-1 line-clamp-2">
                  {project.description}
                </p>

                {/* View Project Button */}
                <div className="pt-2 mt-auto border-t border-slate-100 flex items-center justify-between">
                  <span className="group/btn inline-flex items-center gap-2 text-sm font-semibold text-[#0070F3] group-hover:text-[#0051B3] transition-colors duration-200">
                    <span>View Project</span>
                    <ArrowRight
                      size={15}
                      className="transition-transform duration-300 group-hover:translate-x-1.5"
                    />
                  </span>
                  {project.liveUrl && (
                    <span className="text-[11px] font-medium text-slate-400 flex items-center gap-1">
                      Live App <ExternalLink size={11} />
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 25, filter: "blur(8px)" }}
              animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.94, y: 20, filter: "blur(6px)" }}
              transition={{ duration: 0.4, ease: ultraSmoothEase }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden max-h-[90vh] flex flex-col"
            >
              {/* Header Image */}
              <div className="relative h-64 sm:h-72 bg-slate-950 w-full overflow-hidden flex items-center justify-center shrink-0">
                <img
                  src={activeImage || selectedProject.image}
                  alt={selectedProject.title}
                  decoding="async"
                  className="w-full h-full object-contain"
                />
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-black/50 hover:bg-black/80 text-white backdrop-blur-md transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X size={18} />
                </button>
                <div className="absolute bottom-4 left-6">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#0070F3] text-white shadow-md">
                    {selectedProject.category}
                  </span>
                </div>
              </div>

              {/* Optional Multi-Visual Gallery Switcher */}
              {selectedProject.gallery && selectedProject.gallery.length > 1 && (
                <div className="px-6 py-3 bg-slate-50 border-b border-slate-100 flex items-center gap-2.5 overflow-x-auto shrink-0">
                  {selectedProject.gallery.map((item) => {
                    const isSelected = (activeImage || selectedProject.image) === item.src;
                    return (
                      <button
                        key={item.caption}
                        type="button"
                        onClick={() => setActiveImage(item.src)}
                        className={`flex-none flex flex-col items-center gap-1 group cursor-pointer transition-all ${
                          isSelected ? "opacity-100" : "opacity-65 hover:opacity-100"
                        }`}
                      >
                        <div
                          className={`w-16 h-11 rounded-lg overflow-hidden border-2 transition-all bg-slate-900 ${
                            isSelected
                              ? "border-[#0070F3] shadow-sm scale-105"
                              : "border-transparent group-hover:border-slate-300"
                          }`}
                        >
                          <img
                            src={item.src}
                            alt={item.caption}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <span
                          className={`text-[10px] font-medium max-w-[76px] truncate ${
                            isSelected ? "text-[#0070F3] font-semibold" : "text-slate-500"
                          }`}
                        >
                          {item.caption}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Modal Body */}
              <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-[#0B132B]">
                    {selectedProject.title}
                  </h3>
                  <p className="text-slate-600 text-sm mt-1">
                    {selectedProject.description}
                  </p>
                </div>

                {/* Key Metrics */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-blue-50/60 border border-blue-100">
                  {selectedProject.metrics.map((metric, i) => (
                    <div key={i} className="text-center">
                      <span className="block text-xs font-bold text-[#0070F3]">
                        {metric}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Key Highlights */}
                <div>
                  <h4 className="text-sm font-bold text-[#0B132B] uppercase tracking-wider mb-3">
                    Project Deliverables & Technical Architecture
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.keyHighlights.map((highlight, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                        <CheckCircle2 size={16} className="text-[#0070F3] shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tags */}
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Skills & Technologies
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 text-slate-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-4 flex flex-wrap items-center justify-end gap-3 border-t border-slate-100">
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="px-5 py-2.5 rounded-full text-sm font-semibold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    Close
                  </button>

                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-all cursor-pointer"
                    >
                      <Github size={15} />
                      <span>GitHub</span>
                    </a>
                  )}

                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold text-white bg-[#0070F3] hover:bg-[#0084FF] shadow-lg shadow-blue-500/25 transition-all cursor-pointer"
                    >
                      <Globe size={15} />
                      <span>Live App</span>
                      <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectsSection;
