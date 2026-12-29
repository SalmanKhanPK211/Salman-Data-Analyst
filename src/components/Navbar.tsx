import { useState, useEffect, useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Menu, X, ArrowUpRight, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { BrandChartLogo } from "./TechIcons";
import { ultraSmoothEase, transitionFluidSpring } from "@/lib/animations";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Services", href: "#services" },
  { name: "Certifications", href: "#certifications" },
  { name: "Contact", href: "#contact" },
];

const HEADER_OFFSET = 76;

const scrollToSectionId = (href: string) => {
  const id = href.replace(/^#/, "");
  const target = document.getElementById(id);
  if (!target) return false;

  const y = Math.max(0, target.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET);
  window.scrollTo({
    top: y,
    behavior: "smooth",
  });

  if (window.location.hash !== href) {
    window.history.replaceState(null, "", href);
  }
  return true;
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("Home");
  const location = useLocation();
  const navigate = useNavigate();

  // Track active section and scroll state
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      if (location.pathname !== "/") return;

      const scrollPosition = window.scrollY + 140;
      for (const link of navLinks) {
        const id = link.href.replace(/^#/, "");
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.name);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  // Close drawer on Escape key or when resizing into desktop layout
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Unified synchronous navigation handler for desktop, hamburger drawer, mobile, and sub-routes
  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLElement>, href: string, name: string) => {
      e.preventDefault();
      setActiveSection(name);
      setIsOpen(false);

      if (location.pathname !== "/") {
        navigate(`/${href}`);
        return;
      }

      // Scroll synchronously inside user click/tap gesture so mobile & desktop browsers always honor it
      scrollToSectionId(href);
    },
    [location.pathname, navigate],
  );

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out ${
          scrolled || isOpen
            ? "bg-[#061129]/95 backdrop-blur-xl shadow-lg shadow-black/25 border-b border-blue-900/40 py-3"
            : "bg-transparent py-4 sm:py-5"
        }`}
      >
        <div className="container mx-auto px-4 md:px-8 lg:px-12 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "#home", "Home")}
            className="flex items-center gap-2.5 sm:gap-3 group cursor-pointer"
          >
            <div className="p-1 rounded-lg transition-transform duration-400 group-hover:scale-108 shrink-0">
              <BrandChartLogo size={28} />
            </div>
            <div className="flex flex-col">
              <span className="text-white font-bold text-base sm:text-lg tracking-tight group-hover:text-sky-400 transition-colors duration-300">
                Salman Khan
              </span>
              <span className="text-[11px] sm:text-xs text-slate-400 font-medium tracking-wide">
                Data Analyst
              </span>
            </div>
          </a>

          {/* Desktop Nav Links (lg+ so mid-width laptop windows cleanly use hamburger instead of crowding) */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const isActive = activeSection === link.name;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href, link.name)}
                  className={`relative px-3.5 xl:px-4 py-2 text-sm font-medium transition-colors duration-300 cursor-pointer ${
                    isActive ? "text-white" : "text-slate-300 hover:text-white"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-3 right-3 h-[2.5px] rounded-full bg-gradient-to-r from-blue-500 to-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.6)]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* Right CTA Button ("Let's Talk ↗") */}
          <div className="hidden lg:block">
            <motion.a
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact", "Contact")}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              transition={transitionFluidSpring}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-xs font-semibold text-white bg-slate-900/60 border border-slate-700/80 hover:border-blue-400/60 hover:shadow-[0_0_22px_rgba(0,132,255,0.4)] transition-all duration-300 cursor-pointer"
            >
              Let's Talk <ArrowUpRight size={14} className="text-sky-400" />
            </motion.a>
          </div>

          {/* Mobile & Tablet/Narrow-Desktop Hamburger Toggle Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              className="p-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-white transition-all active:scale-95 cursor-pointer flex items-center justify-center"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-nav-drawer"
            >
              {isOpen ? <X size={22} className="text-sky-400" /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Hamburger Drawer (Transform/opacity only so layout reflow never interrupts scroll) */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              id="mobile-nav-drawer"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: ultraSmoothEase }}
              className="lg:hidden absolute top-full left-0 right-0 z-50 bg-[#061129]/98 backdrop-blur-xl border-b border-blue-900/50 shadow-2xl"
            >
              <div className="container mx-auto px-4 md:px-8 py-4 flex flex-col gap-1 max-h-[calc(100vh-72px)] overflow-y-auto">
                {navLinks.map((link) => {
                  const isActive = activeSection === link.name;
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href, link.name)}
                      className={`w-full flex items-center justify-between py-3 px-4 rounded-xl text-base font-semibold transition-colors duration-200 cursor-pointer touch-manipulation ${
                        isActive
                          ? "text-sky-400 bg-blue-600/20 border border-blue-500/30"
                          : "text-slate-200 hover:text-white hover:bg-white/5 active:bg-white/10"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        {isActive && <span className="w-2 h-2 rounded-full bg-sky-400" />}
                        {link.name}
                      </span>
                      <ChevronRight
                        size={16}
                        className={isActive ? "text-sky-400" : "text-slate-500"}
                      />
                    </a>
                  );
                })}

                {/* Drawer Contact CTA */}
                <div className="pt-3 mt-2 border-t border-slate-800">
                  <a
                    href="#contact"
                    onClick={(e) => handleNavClick(e, "#contact", "Contact")}
                    className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold text-white bg-[#0070F3] hover:bg-[#0084FF] active:scale-98 transition-all shadow-lg shadow-blue-500/25 cursor-pointer touch-manipulation"
                  >
                    <span>Let's Talk</span>
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Backdrop overlay when hamburger drawer is open (click outside to close) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-40 bg-black/45 backdrop-blur-[2px] lg:hidden"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
