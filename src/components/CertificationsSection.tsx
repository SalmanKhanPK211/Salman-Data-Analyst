import { useState, useRef, useMemo } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Award, ExternalLink, X, CheckCircle2, Calendar, ShieldCheck, Copy, Check } from "lucide-react";
import certDabi from "@/assets/certificates/cert-digiskills-dabi.webp";
import certCisco from "@/assets/certificates/cert-cisco-datascience.webp";
import certMysql from "@/assets/certificates/cert-cursa-mysql.webp";
import certActAi from "@/assets/certificates/cert-actai-training.webp";
import certIccgi from "@/assets/certificates/cert-iccgi-speaker.webp";
import certUkri from "@/assets/certificates/cert-ukri-ml-climate.webp";
import certCoursera from "@/assets/certificates/cert-coursera-iot.webp";
import certDen from "@/assets/certificates/cert-den-webdev-internship.webp";
import { ultraSmoothEase } from "@/lib/animations";

export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: "data" | "ai" | "honors";
  categoryLabel: string;
  description: string;
  image: string;
  credentialId?: string;
  securityCode?: string;
  verifyUrl?: string;
  badgeLabel?: string;
};

const certificationsData: Certificate[] = [
  {
    id: "cert-dabi",
    title: "Data Analytics and Business Intelligence",
    issuer: "DigiSkills.pk • Ignite • Virtual University (Govt. of Pakistan)",
    date: "March 14, 2026",
    category: "data",
    categoryLabel: "Data & BI",
    description:
      "Comprehensive certified training covering exploratory data analysis, data cleaning, advanced spreadsheet modeling, Power BI interactive dashboard design, KPI architectures, and data-driven business decisions.",
    image: certDabi,
    credentialId: "KEH29TYMK",
    verifyUrl: "https://digiskills.pk/verify",
    badgeLabel: "Govt. Accredited",
  },
  {
    id: "cert-cisco",
    title: "Introduction to Data Science",
    issuer: "Cisco Networking Academy",
    date: "September 04, 2026",
    category: "data",
    categoryLabel: "Data Science",
    description:
      "Verified student credential mastering data analytics foundations, modern analytics life-cycles, the role of data in Artificial Intelligence and Machine Learning, and career-readiness competencies.",
    image: certCisco,
    credentialId: "Cisco NetAcad Verified Credential",
    badgeLabel: "Cisco Verified",
  },
  {
    id: "cert-mysql",
    title: "SQL for Beginners - MySQL & Database Fundamentals",
    issuer: "Cursa Platform",
    date: "July 02, 2026",
    category: "data",
    categoryLabel: "Databases & SQL",
    description:
      "Relational database design, table architecture, SQL query mastery, complex multi-table joins, subqueries, aggregation, data integrity, and indexing with MySQL.",
    image: certMysql,
    credentialId: "67b91f3bc4ca9a46895a553d044737c9",
    verifyUrl: "https://cursa.app/pt/my-certificate",
    badgeLabel: "Verified Credential",
  },
  {
    id: "cert-actai",
    title: "ACT AI - Awareness, Competency & Tools Training for AI",
    issuer: "Prime Minister's Youth Programme • HEC • NAVTTC • AI SkillBridge",
    date: "July 29, 2026",
    category: "ai",
    categoryLabel: "Artificial Intelligence",
    description:
      "8-week intensive National AI Training Programme (Cycle 1) across AI Foundations, Generative AI, Agentic AI, AI Productivity Tools, and practical AI application pipelines delivered to HEC smart classrooms.",
    image: certActAi,
    credentialId: "ACTAI-C1-2026-01573-H7DR",
    securityCode: "FFQYT-L3EW8",
    verifyUrl: "https://actai.aitskillbridge.pk/verify",
    badgeLabel: "National PM Initiative",
  },
  {
    id: "cert-iccgi",
    title: "Speaker - 4th Int'l Conference on Cognitive & Generative Intelligence (ICCGI 2026)",
    issuer: "ORIC • University of Swabi • Higher Education Commission",
    date: "October 26-27, 2026",
    category: "honors",
    categoryLabel: "Keynote & Research",
    description:
      "Certificate of Appreciation awarded in recognition of outstanding participation as an invited Speaker at the 4th International Conference on Cognitive and Generative Intelligence.",
    image: certIccgi,
    credentialId: "ICCGI-2026-SPEAKER-SK",
    badgeLabel: "Conference Speaker",
  },
  {
    id: "cert-ukri",
    title: "Data to Decisions: Mastering ML for Climate Solutions",
    issuer: "UKRI Ayrton Challenge • GIK Institute • Northumbria University Newcastle",
    date: "July 08, 2026",
    category: "ai",
    categoryLabel: "Machine Learning",
    description:
      "Hands-on workshop conducted under the UKRI Ayrton Challenge Programme (S2Cool Project) building Machine Learning models for climate resilience, predictive energy, and sustainable cooling solutions.",
    image: certUkri,
    credentialId: "UKRI312-S2COOL-GIKI",
    badgeLabel: "UKRI Research",
  },
  {
    id: "cert-coursera",
    title: "IoT for Everyone - Specialization",
    issuer: "Coursera • Higher Education Commission (HEC) • UET Peshawar",
    date: "October 07, 2025",
    category: "honors",
    categoryLabel: "IoT & Analytics",
    description:
      "Authorized online certification by Higher Education Commission covering IoT device architecture, cloud telemetry, sensor data pipelines, and intelligent connected systems.",
    image: certCoursera,
    credentialId: "EE4KG85E7V3N",
    verifyUrl: "https://coursera.org/verify/EE4KG85E7V3N",
    badgeLabel: "HEC / Coursera",
  },
  {
    id: "cert-den",
    title: "Web Development Virtual Internship",
    issuer: "Digital Empowerment Network (DEN)",
    date: "September 08, 2025",
    category: "honors",
    categoryLabel: "Engineering",
    description:
      "Successfully completed rigorous 7-week virtual internship demonstrating proactive engineering skills, frontend development, web application delivery, and collaborative version control.",
    image: certDen,
    credentialId: "STU-WD-251-2195",
    badgeLabel: "Internship Certificate",
  },
];

const CertificationsSection = () => {
  const shouldReduceMotion = useReducedMotion();
  const marqueeRef = useRef<HTMLDivElement>(null);
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [copiedId, setCopiedId] = useState(false);

  // Duplicate all 8 verified credentials for seamless continuous looping in marquee
  const marqueeItems = useMemo(() => {
    return [...certificationsData, ...certificationsData, ...certificationsData];
  }, []);

  const pauseMarquee = () => {
    if (marqueeRef.current) marqueeRef.current.style.animationPlayState = "paused";
  };
  const resumeMarquee = () => {
    if (marqueeRef.current) marqueeRef.current.style.animationPlayState = "running";
  };

  const handleCopyId = (idText: string) => {
    navigator.clipboard.writeText(idText);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
  };

  const durationSec = 75;

  return (
    <section id="certifications" className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 lg:px-12">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: ultraSmoothEase }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 text-sm font-bold text-[#0070F3] tracking-wide uppercase mb-2">
            <span className="w-5 h-[2px] bg-[#0070F3]" />
            <span>Certifications & Honors</span>
            <span className="w-5 h-[2px] bg-[#0070F3]" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B132B] tracking-tight">
            Original Credentials & Continuous Learning
          </h2>
          <p className="text-slate-600 text-sm sm:text-base font-normal max-w-2xl mx-auto mt-3">
            8 verified credentials across Data Analytics, Artificial Intelligence, SQL Databases, and Academic Speaking. Hover over any certificate to pause and inspect full details.
          </p>
        </motion.div>

        {/* Exclusive Moving Marquee Gallery (Continuous Smooth Flow) */}
        <div className="relative overflow-hidden py-6 -mx-4 md:-mx-8 lg:-mx-12">
          {/* Subtle gradient edge masks for smooth fade */}
          <div className="absolute top-0 bottom-0 left-0 w-16 md:w-32 bg-gradient-to-r from-white via-white/80 to-transparent z-10 pointer-events-none" />
          <div className="absolute top-0 bottom-0 right-0 w-16 md:w-32 bg-gradient-to-l from-white via-white/80 to-transparent z-10 pointer-events-none" />

          <div
            ref={marqueeRef}
            className="flex animate-marquee w-max gap-6"
            style={{ animationDuration: `${durationSec}s` }}
          >
            {marqueeItems.map((cert, index) => (
              <div
                key={`marquee-${cert.id}-${index}`}
                onMouseEnter={pauseMarquee}
                onMouseLeave={resumeMarquee}
                onClick={() => setSelectedCert(cert)}
                className="group relative flex-none w-[310px] sm:w-[340px] h-[390px] rounded-2xl bg-white border border-slate-100 shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:border-blue-400/60 hover:shadow-[0_16px_40px_rgba(0,112,243,0.14)] hover:-translate-y-1.5 transition-all duration-400 overflow-hidden cursor-pointer flex flex-col"
              >
                {/* Certificate Image Thumbnail - Fixed Height */}
                <div className="relative h-48 w-full flex-none overflow-hidden bg-slate-950 border-b border-slate-100">
                  <img
                    src={cert.image}
                    alt={cert.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transform transition-transform duration-700 ease-out group-hover:scale-106"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4 backdrop-blur-[2px]">
                    <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-[#0070F3] text-white shadow-lg">
                      <Award size={14} /> View Original Certificate
                    </span>
                  </div>

                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-md text-[10px] font-bold bg-white/95 backdrop-blur-md text-[#0070F3] shadow-sm flex items-center gap-1">
                      <ShieldCheck size={12} /> {cert.badgeLabel || "Verified"}
                    </span>
                  </div>
                </div>

                {/* Card Details - Fixed Proportions */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#0070F3] block mb-1">
                      {cert.categoryLabel}
                    </span>
                    <h3 className="font-bold text-sm text-[#0B132B] group-hover:text-[#0070F3] transition-colors duration-200 line-clamp-2 h-10 leading-snug mb-1.5">
                      {cert.title}
                    </h3>
                    <p className="text-xs font-medium text-slate-500 line-clamp-2 h-8 leading-relaxed">
                      {cert.issuer}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} /> {cert.date}
                    </span>
                    <span className="font-semibold text-[#0070F3] group-hover:underline flex items-center gap-1">
                      Inspect <ExternalLink size={11} />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Certificate Modal View */}
      <AnimatePresence>
        {selectedCert && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md"
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 25, filter: "blur(6px)" }}
              animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.94, y: 20, filter: "blur(4px)" }}
              transition={{ duration: 0.35, ease: ultraSmoothEase }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden max-h-[92vh] flex flex-col"
            >
              {/* Full Image Header with Zoom Container */}
              <div className="relative h-72 sm:h-96 bg-slate-950 w-full overflow-hidden flex items-center justify-center p-2">
                <img
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  decoding="async"
                  className="w-full h-full object-contain rounded-xl shadow-inner"
                />
                <button
                  onClick={() => setSelectedCert(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-black/60 hover:bg-black/90 text-white backdrop-blur-md transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8 overflow-y-auto space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-[#0070F3] border border-blue-200/60 flex items-center gap-1.5">
                    <ShieldCheck size={14} /> {selectedCert.badgeLabel || "Verified Credential"}
                  </span>
                  <span className="text-xs text-slate-400 font-medium">Issued: {selectedCert.date}</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-[#0B132B]">
                  {selectedCert.title}
                </h3>

                <p className="text-xs sm:text-sm font-semibold text-slate-700">
                  Organization / Issuer: <span className="text-[#0070F3]">{selectedCert.issuer}</span>
                </p>

                <p className="text-slate-600 text-sm leading-relaxed">
                  {selectedCert.description}
                </p>

                {selectedCert.credentialId && (
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                        Credential ID / Registration
                      </span>
                      <span className="text-xs sm:text-sm font-mono font-medium text-slate-800">
                        {selectedCert.credentialId}
                      </span>
                      {selectedCert.securityCode && (
                        <span className="block text-[11px] font-mono text-slate-500 mt-0.5">
                          Security Code: {selectedCert.securityCode}
                        </span>
                      )}
                    </div>
                    <button
                      onClick={() => handleCopyId(selectedCert.credentialId || "")}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      {copiedId ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                      <span>{copiedId ? "Copied!" : "Copy ID"}</span>
                    </button>
                  </div>
                )}

                {/* Footer Buttons */}
                <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-100">
                  <button
                    onClick={() => setSelectedCert(null)}
                    className="px-5 py-2.5 rounded-full text-sm font-semibold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                  {selectedCert.verifyUrl && (
                    <a
                      href={selectedCert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold text-white bg-[#0070F3] hover:bg-[#0084FF] shadow-lg shadow-blue-500/25 transition-all cursor-pointer"
                    >
                      <span>Verify Authenticity</span>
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

export default CertificationsSection;
