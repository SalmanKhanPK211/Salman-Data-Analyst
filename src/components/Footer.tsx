import { Github, Linkedin, Mail, Heart } from "lucide-react";
import { BrandChartLogo } from "./TechIcons";

const footerLinks = [
  { icon: Github, href: "https://github.com/SalmanKhanPK211", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/salman-khan-a196773aa", label: "LinkedIn" },
  { icon: Mail, href: "https://mail.google.com/mail/?view=cm&to=salmankhan.pk211@gmail.com", label: "Email" },
];

const Footer = () => (
  <footer className="py-12 px-4 bg-[#050D1E] border-t border-slate-800 text-white">
    <div className="container mx-auto px-4 md:px-8 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
      {/* Brand */}
      <a href="#home" className="flex items-center gap-3 group">
        <BrandChartLogo size={24} />
        <div className="flex flex-col text-left">
          <span className="text-white font-bold text-base tracking-tight group-hover:text-sky-400 transition-colors">
            Salman Khan
          </span>
          <span className="text-[11px] text-slate-400 font-medium">
            Data Analyst Portfolio
          </span>
        </div>
      </a>

      {/* Social links */}
      <div className="flex items-center gap-3">
        {footerLinks.map(({ icon: Icon, href, label }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-sky-400/50 hover:shadow-[0_0_15px_rgba(0,132,255,0.3)] transition-all duration-300"
            aria-label={label}
          >
            <Icon size={18} />
          </a>
        ))}
      </div>

      {/* Copyright */}
      <p className="text-xs text-slate-500 flex items-center gap-1.5">
        © {new Date().getFullYear()} Salman Khan. Designed with{" "}
        <Heart size={13} className="text-red-500 fill-red-500 animate-pulse" /> for Data & Analytics.
      </p>
    </div>
  </footer>
);

export default Footer;
