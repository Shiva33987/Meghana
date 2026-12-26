import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Phone,
  Siren,
  CalendarCheck,
  ChevronDown,
  Menu,
  X,
  MapPin,
  Sparkles,
  RotateCcw,
  Clock,
  ArrowRight,
  Stethoscope,
} from "lucide-react";
import { MeghanaLogo } from "./MeghanaLogo";
import { SpecialityIcon } from "./SpecialityIcon";
import { HOSPITAL_CONTACT, SPECIALITIES, BRANCHES } from "../data/hospitalData";

export function Navbar() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const replayIntro = () => {
    window.dispatchEvent(new CustomEvent("replay-meghana-intro"));
  };

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const navLinkClass = (href) =>
    `relative px-3.5 py-2 text-[13px] font-bold rounded-xl transition-all duration-200 flex items-center gap-1.5 ${
      isActive(href)
        ? "bg-white text-[#C82032] shadow-sm ring-1 ring-slate-200/80"
        : "text-slate-700 hover:text-[#0072BC] hover:bg-white/70"
    }`;

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/88 backdrop-blur-xl shadow-md border-b border-slate-200/80"
          : "bg-white/98 backdrop-blur-md border-b border-slate-200"
      }`}
    >
      {/* Top Executive Utility Bar */}
      <div className="bg-gradient-to-r from-[#0B3C68] via-[#0D4A80] to-[#0B3C68] text-white text-xs border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 sm:gap-4 overflow-x-auto no-scrollbar">
            <a
              href={`tel:${HOSPITAL_CONTACT.emergency.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#C82032]/25 border border-rose-400/35 font-bold text-white hover:bg-[#C82032]/40 transition-colors whitespace-nowrap"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-85" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C82032]" />
              </span>
              <Siren className="w-3.5 h-3.5 text-rose-300" />
              <span>24/7 Emergency: {HOSPITAL_CONTACT.emergency}</span>
            </a>

            <span className="hidden md:inline-flex items-center gap-1.5 text-sky-100/90 whitespace-nowrap">
              <MapPin className="w-3.5 h-3.5 text-sky-300" />
              <span>Wanaparthy, Telangana</span>
            </span>

            <span className="hidden lg:inline text-white/25">|</span>

            <span className="hidden lg:inline-flex items-center gap-1.5 text-emerald-300 font-semibold whitespace-nowrap">
              <Clock className="w-3.5 h-3.5" />
              <span>Open 24 Hours</span>
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <button
              type="button"
              onClick={replayIntro}
              className="hidden md:inline-flex items-center gap-1 text-sky-200 hover:text-white transition-colors cursor-pointer font-medium"
              title="Replay Meghana Hospital Logo Animation"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Replay Intro</span>
            </button>
            <Link
              to="/health-packages"
              className="hidden sm:inline-flex items-center gap-1 text-sky-100 hover:text-white transition-colors font-medium"
            >
              <Sparkles className="w-3 h-3 text-amber-300" />
              <span>Health Packages</span>
            </Link>
            <Link
              to="/contact"
              className="text-sky-100 hover:text-white font-semibold transition-colors"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[76px] flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link
          to="/"
          className="shrink-0 focus:outline-none group transition-transform duration-200 hover:scale-[1.01]"
          aria-label="Meghana Hospital Home"
        >
          <MeghanaLogo compact />
        </Link>

        {/* Centered Pill Navigation Capsule (Desktop) */}
        <nav
          className="hidden lg:flex items-center gap-1 bg-slate-100/85 border border-slate-200/80 rounded-2xl p-1.5 shadow-inner"
          aria-label="Main Navigation"
        >
          <Link to="/" className={navLinkClass("/")}>
            Home
          </Link>
          <Link to="/about" className={navLinkClass("/about")}>
            About Us
          </Link>

          {/* Specialities Mega Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("specialities")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <Link to="/specialities" className={navLinkClass("/specialities")}>
              <span>Specialities</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openDropdown === "specialities" ? "rotate-180 text-[#0072BC]" : ""
                }`}
              />
            </Link>

            <AnimatePresence>
              {openDropdown === "specialities" && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[600px] z-50"
                >
                  <div className="bg-white rounded-3xl shadow-2xl border border-slate-200/90 p-5 overflow-hidden">
                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-[#0B3C68]">
                        Centres of Excellence &amp; Departments
                      </span>
                      <span className="text-[11px] font-bold text-[#C82032] bg-[#FDF2F3] px-2.5 py-0.5 rounded-full">
                        70+ Specialities
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      {SPECIALITIES.slice(0, 8).map((spec) => (
                        <Link
                          key={spec.slug}
                          to={`/specialities/${spec.slug}`}
                          onClick={() => setOpenDropdown(null)}
                          className="flex items-start gap-3 p-2.5 rounded-2xl hover:bg-[#EFF7FC] transition-colors group"
                        >
                          <div className="w-9 h-9 rounded-xl bg-[#EFF7FC] group-hover:bg-[#0072BC] text-[#0072BC] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                            <SpecialityIcon name={spec.iconName} className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-slate-900 group-hover:text-[#0072BC] truncate">
                              {spec.name}
                            </div>
                            {spec.institute ? (
                              <div className="text-[10px] font-semibold text-[#C82032] truncate mt-0.5">
                                {spec.institute}
                              </div>
                            ) : (
                              <div className="text-[10px] text-slate-500 truncate mt-0.5">
                                24/7 Clinical Care
                              </div>
                            )}
                          </div>
                        </Link>
                      ))}
                    </div>

                    <Link
                      to="/specialities"
                      onClick={() => setOpenDropdown(null)}
                      className="mt-4 py-2.5 px-4 flex items-center justify-between text-xs font-bold text-white bg-gradient-to-r from-[#0B3C68] to-[#0072BC] rounded-xl hover:opacity-95 transition-opacity"
                    >
                      <span>Explore All Clinical Specialities</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link to="/doctors" className={navLinkClass("/doctors")}>
            Find a Doctor
          </Link>

          {/* Branches Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("branches")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <Link to="/branches" className={navLinkClass("/branches")}>
              <span>Branches</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openDropdown === "branches" ? "rotate-180 text-[#0072BC]" : ""
                }`}
              />
            </Link>

            <AnimatePresence>
              {openDropdown === "branches" && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[360px] z-50"
                >
                  <div className="bg-white rounded-3xl shadow-2xl border border-slate-200/90 p-4 space-y-1.5">
                    <div className="px-2 pb-2 mb-1 border-b border-slate-100 flex items-center justify-between">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-[#0B3C68]">
                        Hospital Locations
                      </span>
                      <span className="text-[11px] font-bold text-[#0072BC]">Telangana</span>
                    </div>
                    {BRANCHES.map((branch) => (
                      <Link
                        key={branch.id}
                        to={`/branches#${branch.id}`}
                        onClick={() => setOpenDropdown(null)}
                        className="flex items-start gap-3 p-2.5 rounded-2xl hover:bg-[#EFF7FC] transition-colors group"
                      >
                        <div className="w-8 h-8 rounded-xl bg-[#FDF2F3] text-[#C82032] flex items-center justify-center shrink-0 mt-0.5">
                          <MapPin className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-slate-900 group-hover:text-[#0072BC] truncate">
                            {branch.name}
                          </div>
                          <div className="text-[11px] text-slate-500 truncate">
                            {branch.area}, {branch.city}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link to="/health-packages" className={navLinkClass("/health-packages")}>
            Health Packages
          </Link>
        </nav>

        {/* Right Action Cluster */}
        <div className="flex items-center gap-2.5">
          <a
            href={`tel:${HOSPITAL_CONTACT.helpline.replace(/\s+/g, "")}`}
            className="hidden xl:inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-[#EFF7FC] hover:border-[#0072BC]/40 text-slate-800 text-xs font-bold transition-all"
          >
            <Phone className="w-3.5 h-3.5 text-[#0072BC]" />
            <span>{HOSPITAL_CONTACT.helpline}</span>
          </a>

          <Link
            to="/book-appointment"
            className="hidden sm:inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#C82032] to-[#A31827] hover:from-[#B01A2B] hover:to-[#8C1320] text-white text-xs sm:text-sm font-bold shadow-md shadow-rose-900/15 hover:shadow-lg hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            <CalendarCheck className="w-4 h-4" />
            <span>Book Appointment</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:bg-[#EFF7FC] hover:text-[#0072BC] transition-colors cursor-pointer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className="lg:hidden overflow-hidden border-t border-slate-200 bg-white shadow-xl"
          >
            <div className="px-4 py-4 space-y-1.5">
              {[
                { label: "Home", to: "/" },
                { label: "About Us", to: "/about" },
                { label: "Specialities & Institutes", to: "/specialities" },
                { label: "Find a Doctor", to: "/doctors" },
                { label: "Hospital Branches", to: "/branches" },
                { label: "Health Packages", to: "/health-packages" },
                { label: "Contact & Emergency", to: "/contact" },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-bold transition-colors ${
                    isActive(item.to)
                      ? "bg-[#EFF7FC] text-[#0072BC]"
                      : "text-slate-800 hover:bg-slate-50"
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowRight className="w-4 h-4 text-slate-400" />
                </Link>
              ))}

              <div className="pt-3 grid grid-cols-2 gap-2.5">
                <a
                  href={`tel:${HOSPITAL_CONTACT.emergency.replace(/\s+/g, "")}`}
                  className="flex items-center justify-center gap-1.5 py-3 rounded-xl bg-[#FDF2F3] border border-rose-200 text-[#C82032] text-xs font-bold"
                >
                  <Stethoscope className="w-4 h-4" />
                  <span>Call {HOSPITAL_CONTACT.emergency}</span>
                </a>
                <Link
                  to="/book-appointment"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-1.5 py-3 rounded-xl bg-gradient-to-r from-[#C82032] to-[#A31827] text-white text-xs font-bold shadow-md"
                >
                  <CalendarCheck className="w-4 h-4" />
                  <span>Book Now</span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
