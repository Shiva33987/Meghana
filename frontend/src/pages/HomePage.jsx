import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  CalendarCheck,
  UserSearch,
  Siren,
  HeartPulse,
  MapPin,
  Phone,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ShieldCheck,
  Award,
  Clock,
  Users,
  Building2,
  Star,
  CheckCircle2,
  Cpu,
  Microscope,
  Activity,
} from "lucide-react";
import {
  HERO_SLIDES,
  DOCTORS,
  BRANCHES,
  HEALTH_PACKAGES,
  TESTIMONIALS,
  HOSPITAL_CONTACT,
} from "../data/hospitalData";
import Center from "../components/Center";

export default function HomePage() {
  const navigate = useNavigate();
  const [testIndex, setTestIndex] = useState(0);
  const [testPaused, setTestPaused] = useState(false);

  const SPECIALITY_ROUTE_MAP = {
    "heart-vascular": "/specialities/cardiology",
    "brain-nervous": "/specialities/neurosciences",
    "bones-movement": "/specialities/orthopaedics",
    "digestive-health": "/specialities/gastroenterology",
    "respiratory-care": "/specialities/pulmonology",
    "gynecology-womens": "/specialities/gynaecology",
    dermatology: "/specialities/general-medicine",
    "ent-care": "/specialities",
  };

  useEffect(() => {
    if (testPaused) return;
    const timer = setInterval(() => {
      setTestIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [testPaused]);

  const currentHero = HERO_SLIDES[0];

  return (
    <div className="bg-white">
      {/* 1. HERO SECTION WITH NATURAL VIDEO BACKGROUND */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        {/* Crisp, Solid Full-Brightness Hospital Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover"
        >
          <source src="/videos/hero-hospital.mp4" type="video/mp4" />
        </video>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-4 sm:space-y-5">
              <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-slate-950/55 backdrop-blur-md border border-white/25 text-[10px] sm:text-xs font-bold tracking-wide uppercase text-sky-100">
                <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-rose-300 shrink-0" />
                <span>{currentHero.badge}</span>
              </div>

              <h1 className="text-[28px] sm:text-5xl lg:text-[52px] font-extrabold tracking-tight leading-[1.12] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
                {currentHero.title}
              </h1>

              <p className="text-sm sm:text-lg text-white/95 max-w-xl leading-relaxed drop-shadow-[0_1px_6px_rgba(0,0,0,0.7)]">
                500+ senior specialists, 70+ clinical departments, and 24/7 trauma &amp; critical care.
              </p>

              <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3.5 pt-1">
                <Link
                  to={currentHero.primaryCta.href}
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3.5 py-3 sm:px-6 sm:py-3.5 rounded-xl bg-[#C82032] hover:bg-[#A31827] text-white font-bold text-xs sm:text-base shadow-lg transition-all text-center"
                >
                  <CalendarCheck className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                  <span>Book Appointment</span>
                </Link>
                <Link
                  to={currentHero.secondaryCta.href}
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3.5 py-3 sm:px-6 sm:py-3.5 rounded-xl bg-slate-950/45 hover:bg-slate-950/65 border border-white/30 text-white font-bold text-xs sm:text-base backdrop-blur-md transition-all text-center"
                >
                  <span>{currentHero.secondaryCta.label}</span>
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                </Link>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] sm:text-xs font-semibold text-white/95 drop-shadow-[0_1px_4px_rgba(0,0,0,0.75)]">
                <span className="inline-flex items-center gap-1.5">
                  <Siren className="w-3.5 h-3.5 text-rose-400" />
                  <span>24/7 Emergency: {HOSPITAL_CONTACT.emergency}</span>
                </span>
                <span className="text-white/40">•</span>
                <span>Open 24 Hours</span>
                <span className="hidden sm:inline text-white/40">•</span>
                <span className="hidden sm:inline">Wanaparthy &amp; Telangana</span>
              </div>
            </div>

            {/* Right Clinical Readiness Card (Visible on Desktop, Hidden on Mobile for Compact Hero) */}
            <div className="hidden lg:block lg:col-span-5">
              <div className="bg-slate-950/45 backdrop-blur-md border border-white/25 rounded-3xl p-7 shadow-2xl space-y-5">
                <div className="flex items-center justify-between border-b border-white/15 pb-4">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-sky-200 font-bold">
                      Clinical Readiness
                    </p>
                    <p className="text-lg font-extrabold text-white mt-0.5">
                      {currentHero.statHighlight}
                    </p>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-[#C82032] flex items-center justify-center shadow-lg">
                    <HeartPulse className="w-6 h-6 text-white" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3.5">
                  <div className="p-3.5 rounded-2xl bg-white/10">
                    <div className="text-2xl font-extrabold text-white">500+</div>
                    <div className="text-xs text-sky-100 mt-0.5">Senior Specialists</div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white/10">
                    <div className="text-2xl font-extrabold text-white">70+</div>
                    <div className="text-xs text-sky-100 mt-0.5">Clinical Specialities</div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white/10">
                    <div className="text-2xl font-extrabold text-white">12+</div>
                    <div className="text-xs text-sky-100 mt-0.5">Hospital Centres</div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white/10">
                    <div className="text-2xl font-extrabold text-white">24/7</div>
                    <div className="text-xs text-sky-100 mt-0.5">Trauma &amp; Cath Lab</div>
                  </div>
                </div>

                <div className="pt-1 flex items-center justify-between text-xs text-sky-100">
                  <span className="inline-flex items-center gap-1.5">
                    <Siren className="w-4 h-4 text-rose-300" />
                    Emergency: <strong>{HOSPITAL_CONTACT.emergency}</strong>
                  </span>
                  <Link to="/book-appointment" className="font-bold text-white underline">
                    Instant Booking →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. QUICK ACTION DOCK (Ultra-Compact on Mobile, Full Glassmorphic Bar on Desktop) */}
      <section className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-7 sm:-mt-12 mb-6 sm:mb-10">
        <div className="bg-white/95 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-2 sm:p-3 shadow-xl sm:shadow-2xl shadow-slate-900/10 border border-slate-200/80">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-3">
            {[
              {
                title: "Book Appointment",
                sub: "Instant OPD slot",
                href: "/book-appointment",
                icon: CalendarCheck,
                featured: true,
                iconWrap: "bg-white/20 text-white",
              },
              {
                title: "Find a Doctor",
                sub: "500+ Specialists",
                href: "/doctors",
                icon: UserSearch,
                iconWrap: "bg-gradient-to-br from-[#0072BC] to-[#0B3C68] text-white shadow-sm",
              },
              {
                title: "24/7 Emergency",
                sub: HOSPITAL_CONTACT.emergency,
                href: "/contact",
                icon: Siren,
                iconWrap: "bg-[#FDF2F3] text-[#C82032] ring-1 ring-rose-200",
              },
              {
                title: "Health Packages",
                sub: "Starts at ₹2,499",
                href: "/health-packages",
                icon: HeartPulse,
                iconWrap: "bg-[#EFF7FC] text-[#0072BC] ring-1 ring-sky-200",
              },
              {
                title: "Our Branches",
                sub: "Wanaparthy & Regional",
                href: "/branches",
                icon: MapPin,
                iconWrap: "bg-[#EFF7FC] text-[#0072BC] ring-1 ring-sky-200",
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.title}
                  to={item.href}
                  className={`group relative rounded-xl sm:rounded-2xl p-2.5 sm:p-4 transition-all duration-200 flex flex-row items-center gap-2.5 sm:gap-3.5 ${
                    item.featured
                      ? "bg-gradient-to-br from-[#C82032] to-[#A31827] text-white shadow-md sm:shadow-lg shadow-rose-900/20 hover:shadow-xl hover:-translate-y-0.5"
                      : "bg-slate-50/80 hover:bg-white border border-slate-200/70 hover:border-[#0072BC]/50 hover:shadow-md hover:-translate-y-0.5"
                  } ${idx === 4 ? "col-span-2 sm:col-span-1 justify-center sm:justify-start" : ""}`}
                >
                  <div
                    className={`w-8 h-8 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${item.iconWrap}`}
                  >
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="min-w-0 sm:flex-1">
                    <div
                      className={`text-xs sm:text-sm font-extrabold leading-tight ${
                        item.featured
                          ? "text-white"
                          : "text-slate-900 group-hover:text-[#0072BC]"
                      }`}
                    >
                      {item.title}
                    </div>
                    <div
                      className={`hidden sm:block text-xs mt-0.5 font-medium ${
                        item.featured ? "text-rose-100" : "text-slate-500"
                      }`}
                    >
                      {item.sub}
                    </div>
                  </div>
                  <ArrowRight
                    className={`hidden sm:block w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 ${
                      item.featured
                        ? "text-white/80"
                        : "text-slate-300 group-hover:text-[#0072BC]"
                    }`}
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. CENTRES OF EXCELLENCE (From /center/Center.jsx) */}
      <Center
        imageBasePath="/images/center"
        onSelectSpecialty={(item) =>
          navigate(SPECIALITY_ROUTE_MAP[item.id] || "/specialities")
        }
        onExploreAll={() => navigate("/specialities")}
      />

      {/* 4. WHY MEGHANA HOSPITAL — EXECUTIVE TRUST & IMPACT BENTO */}
      <section className="relative py-12 sm:py-20 bg-gradient-to-br from-[#EFF7FC] via-[#F8FAFC] to-[#FDF2F3] border-y border-sky-100/80 overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            background:
              "radial-gradient(circle at 90% 20%, rgba(239, 247, 252, 0.9) 0%, transparent 45%), radial-gradient(circle at 10% 80%, rgba(253, 242, 243, 0.7) 0%, transparent 40%)",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FDF2F3] border border-rose-200/80 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#C82032]">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Why Meghana Hospital</span>
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.14] text-[#0B3C68]">
              Ethical, Transparent &amp;{" "}
              <span className="text-[#0072BC]">World-Class Healthcare</span>
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
              Guided by our emblem of the caring hand and healing heart, Meghana Hospital pairs
              next-generation medical technology with compassionate bedside care—backed 24/7 by
              multispecialty safety nets and senior clinicians.
            </p>

            {/* 2x2 Feature Pills (2x2 on Both Mobile & Desktop) */}
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3 pt-1">
              {[
                { icon: ShieldCheck, text: "NABH Clinical Protocols", color: "text-[#0072BC] bg-[#EFF7FC]" },
                { icon: Siren, text: "24/7 Cath Lab & Trauma", color: "text-[#C82032] bg-[#FDF2F3]" },
                { icon: Cpu, text: "Robotic Surgery & 3T MRI", color: "text-[#0072BC] bg-[#EFF7FC]" },
                { icon: CheckCircle2, text: "Cashless Insurance Desk", color: "text-emerald-600 bg-emerald-50" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.text}
                    className="flex items-center gap-2 sm:gap-3 p-2.5 sm:p-3 rounded-xl sm:rounded-2xl bg-white border border-slate-200/80 shadow-2xs hover:shadow-sm transition-all"
                  >
                    <div className={`w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0 ${item.color}`}>
                      <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </div>
                    <span className="text-[11px] sm:text-sm font-bold text-slate-800 leading-tight">
                      {item.text}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="pt-2 grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5 sm:gap-3">
              <Link
                to="/about"
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-6 py-3 sm:py-3.5 rounded-xl bg-gradient-to-r from-[#0B3C68] to-[#0072BC] hover:opacity-95 text-white font-bold text-xs sm:text-sm shadow-lg shadow-sky-900/15 transition-all text-center"
              >
                <span>About Hospital</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-6 py-3 sm:py-3.5 rounded-xl bg-white border border-slate-300 hover:border-[#C82032] hover:text-[#C82032] text-slate-800 font-bold text-xs sm:text-sm transition-colors text-center"
              >
                <span>Second Opinion</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Luxury 2x2 Asymmetric Stat Grid (Staggered on Mobile & Desktop) */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-3 sm:gap-5 pb-3 sm:pb-4">
            {/* Stat 1: Blue Gradient Hero Card */}
            <div className="rounded-2xl sm:rounded-3xl p-4 sm:p-7 bg-gradient-to-br from-[#0B3C68] to-[#0072BC] text-white shadow-xl shadow-sky-900/20 flex flex-col justify-between min-h-[140px] sm:min-h-[185px] hover:-translate-y-1 transition-transform duration-300">
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                <Users className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <div className="mt-3 sm:mt-4">
                <div className="text-2xl sm:text-4xl font-black tracking-tight">500+</div>
                <div className="text-[11px] sm:text-sm font-semibold text-sky-100 mt-0.5 sm:mt-1">
                  Senior Doctors &amp; Surgeons
                </div>
              </div>
            </div>

            {/* Stat 2: Elevated White Card with Crimson Accent */}
            <div className="rounded-2xl sm:rounded-3xl p-4 sm:p-7 bg-white border border-slate-200/90 shadow-lg shadow-slate-900/5 flex flex-col justify-between min-h-[140px] sm:min-h-[185px] translate-y-2.5 sm:translate-y-4 hover:shadow-xl transition-all duration-300">
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-[#FDF2F3] text-[#C82032] flex items-center justify-center">
                <Building2 className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="mt-3 sm:mt-4">
                <div className="text-2xl sm:text-4xl font-black text-[#0B3C68] tracking-tight">
                  1,300+
                </div>
                <div className="text-[11px] sm:text-sm font-semibold text-slate-600 mt-0.5 sm:mt-1">
                  Hospital Beds Network
                </div>
              </div>
            </div>

            {/* Stat 3: Elevated White Card with Blue Accent */}
            <div className="rounded-2xl sm:rounded-3xl p-4 sm:p-7 bg-white border border-slate-200/90 shadow-lg shadow-slate-900/5 flex flex-col justify-between min-h-[140px] sm:min-h-[185px] hover:shadow-xl transition-all duration-300">
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-[#EFF7FC] text-[#0072BC] flex items-center justify-center">
                <Award className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="mt-3 sm:mt-4">
                <div className="text-2xl sm:text-4xl font-black text-[#0B3C68] tracking-tight">
                  70+
                </div>
                <div className="text-[11px] sm:text-sm font-semibold text-slate-600 mt-0.5 sm:mt-1">
                  Medical Specialities
                </div>
              </div>
            </div>

            {/* Stat 4: Crimson Gradient Hero Card */}
            <div className="rounded-2xl sm:rounded-3xl p-4 sm:p-7 bg-gradient-to-br from-[#C82032] to-[#A31827] text-white shadow-xl shadow-rose-900/20 flex flex-col justify-between min-h-[140px] sm:min-h-[185px] translate-y-2.5 sm:translate-y-4 hover:-translate-y-1 transition-transform duration-300">
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <div className="mt-3 sm:mt-4">
                <div className="text-2xl sm:text-4xl font-black tracking-tight">1M+</div>
                <div className="text-[11px] sm:text-sm font-semibold text-rose-100 mt-0.5 sm:mt-1">
                  Patients Treated Safely
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SPECIALISTS WHO CARE — AUTO-SCROLLING MARQUEE SECTION */}
      <section className="py-10 sm:py-16 lg:py-20 max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Compact Mobile Header (Keeps Mobile Short & Clean) */}
        <div className="flex sm:hidden items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-extrabold leading-tight">
              <span className="text-[#0072BC]">Specialists </span>
              <span className="text-[#C82032]">Who Care.</span>
            </h2>
            <p className="text-[11px] text-slate-500">Advanced expertise. Personalised care.</p>
          </div>
          <Link
            to="/doctors"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#0072BC] shrink-0"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="flex flex-row gap-4 sm:gap-6 items-stretch">
          {/* Left Fixed Intro Card (Tablet & Desktop) */}
          <div className="hidden sm:flex sm:w-64 lg:w-72 shrink-0 bg-white rounded-3xl border border-slate-200/90 p-7 shadow-sm flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#EFF7FC] text-[#0072BC] flex items-center justify-center">
                <Users className="w-6 h-6" />
              </div>

              <h2 className="text-3xl font-extrabold leading-tight">
                <span className="text-[#0072BC] block">Specialists</span>
                <span className="text-[#C82032] block">Who Care.</span>
              </h2>

              <div className="w-10 h-1 rounded-full bg-[#C82032]" />

              <p className="text-sm text-slate-600 leading-relaxed">
                Advanced expertise.
                <br />
                Personalised care.
              </p>
            </div>

            <Link
              to="/doctors"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#0072BC] hover:text-[#C82032] transition-colors"
            >
              <span>View All Doctors</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Right Continuous Auto-Scrolling Cards Track */}
          <div className="relative flex-1 min-w-0 overflow-hidden marquee-wrapper">
            {/* Soft Right Fade Edge */}
            <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-8 sm:w-16 z-10 bg-gradient-to-l from-white to-transparent" />

            <div className="animate-marquee gap-3.5 sm:gap-5 py-1.5">
              {[...DOCTORS, ...DOCTORS].map((doc, idx) => (
                <div
                  key={`${doc.id}-${idx}`}
                  className="w-[205px] sm:w-[270px] lg:w-[290px] shrink-0 bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 hover:border-[#0072BC]/50 overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
                >
                  {/* Top Portrait Image with Floating Rating & Experience Badges */}
                  <div className="relative h-32 sm:h-56 bg-slate-100 overflow-hidden">
                    {doc.image ? (
                      <img
                        src={doc.image}
                        alt={doc.name}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center font-black text-3xl text-[#0072BC]">
                        {doc.initials}
                      </div>
                    )}

                    {/* Subtle Bottom Vignette */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 sm:h-20 bg-gradient-to-t from-slate-950/55 via-slate-950/15 to-transparent" />

                    {/* Top-Right Rating Pill */}
                    <div className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 inline-flex items-center gap-1 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-white/92 backdrop-blur-md text-slate-900 text-[10px] sm:text-[11px] font-extrabold shadow-sm">
                      <Star className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-amber-400 text-amber-400" />
                      <span>{doc.rating || "4.9"}</span>
                    </div>

                    {/* Bottom-Left Experience Badge */}
                    <div className="absolute bottom-2.5 left-2.5 sm:bottom-3 sm:left-3 inline-flex items-center px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-[#0B3C68]/85 backdrop-blur-md text-white text-[10px] sm:text-[11px] font-bold border border-white/15">
                      {doc.experience}
                    </div>
                  </div>

                  {/* Card Details */}
                  <div className="p-3.5 sm:p-5 flex-1 flex flex-col justify-between">
                    <div className="space-y-1.5 sm:space-y-2">
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#EFF7FC] border border-sky-200/80 text-[#0072BC] text-[10px] sm:text-[11px] font-bold">
                        {doc.specialityName.split("&")[0].trim()}
                      </span>

                      <h3 className="text-sm sm:text-[17px] font-extrabold text-[#0B3C68] group-hover:text-[#0072BC] transition-colors leading-snug truncate">
                        {doc.name}
                      </h3>

                      <p className="hidden sm:block text-xs font-medium text-slate-600 line-clamp-2 min-h-[32px]">
                        {doc.designation}
                      </p>

                      <div className="flex items-center gap-1 text-[11px] sm:text-xs text-slate-500">
                        <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#C82032] shrink-0" />
                        <span className="truncate font-medium">{doc.branchName}</span>
                      </div>
                    </div>

                    <div className="mt-3 sm:mt-4 pt-2.5 sm:pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2">
                      <Link
                        to={`/doctors/${doc.id}`}
                        className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-extrabold text-[#0072BC] hover:text-[#C82032] transition-colors whitespace-nowrap"
                      >
                        <span>Profile</span>
                        <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      </Link>

                      <Link
                        to={`/book-appointment?doctor=${doc.id}`}
                        className="px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-lg sm:rounded-xl bg-gradient-to-r from-[#C82032] to-[#A31827] hover:opacity-95 text-white text-[11px] sm:text-xs font-bold shadow-xs transition-all whitespace-nowrap"
                      >
                        Book Now
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. TECHNOLOGY & INFRASTRUCTURE */}
      <section className="relative py-16 sm:py-20 bg-gradient-to-br from-[#082B4D] via-[#0B3C68] to-[#005B96] text-white overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "radial-gradient(circle at 15% 20%, #0072BC 0%, transparent 45%), radial-gradient(circle at 85% 80%, #C82032 0%, transparent 45%)",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-extrabold uppercase tracking-[0.18em] text-rose-300">
              Advanced Infrastructure
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold mt-2.5">
              Next-Generation Medical Technology
            </h2>
            <p className="text-sky-100 mt-2.5 text-sm sm:text-base">
              Precision diagnostics and minimally invasive surgical suites engineered for faster
              recovery and zero-compromise safety.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {[
              {
                num: "01",
                icon: Cpu,
                title: "Robotic Surgical Suite",
                desc: "Sub-millimetre precision for knee, hip, and complex onco-surgeries.",
              },
              {
                num: "02",
                icon: Microscope,
                title: "3T MRI & PET-CT",
                desc: "High-definition molecular imaging for rapid, accurate staging.",
              },
              {
                num: "03",
                icon: Activity,
                title: "Bi-Plane Cath Labs",
                desc: "24/7 interventional cardiology and neuro-vascular emergency care.",
              },
              {
                num: "04",
                icon: ShieldCheck,
                title: "Modular OTs & ICUs",
                desc: "HEPA-filtered laminar airflow theatres with 1:1 critical care nursing.",
              },
            ].map((tech, idx) => {
              const Icon = tech.icon;
              return (
                <motion.div
                  key={tech.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="group rounded-2xl sm:rounded-3xl bg-white/10 backdrop-blur-md border border-white/15 p-4 sm:p-6 hover:bg-white/15 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3 sm:mb-5">
                      <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-br from-[#C82032] to-[#A31827] flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                        <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                      </div>
                      <span className="text-[11px] sm:text-xs font-black text-white/40">
                        {tech.num}
                      </span>
                    </div>
                    <h3 className="font-extrabold text-sm sm:text-lg text-white leading-snug">
                      {tech.title}
                    </h3>
                    <p className="text-[11px] sm:text-sm text-sky-100/90 mt-1.5 sm:mt-2 leading-relaxed line-clamp-3 sm:line-clamp-none">
                      {tech.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. OUR BRANCHES — FLAGSHIP SPOTLIGHT + REGIONAL NETWORK */}
      <section className="py-16 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FDF2F3] text-[#C82032] text-[11px] font-extrabold uppercase tracking-[0.16em]">
              <MapPin className="w-3.5 h-3.5" />
              <span>Hospital Network</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B3C68] mt-2">
              Our Branches Across Telangana
            </h2>
          </div>
          <Link
            to="/branches"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#EFF7FC] hover:bg-[#0072BC] text-[#0072BC] hover:text-white text-xs font-bold transition-colors self-start sm:self-auto"
          >
            <span>Explore All Locations</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Flagship Spotlight Card (Wanaparthy) */}
          {BRANCHES.slice(0, 1).map((flagship) => (
            <motion.div
              key={flagship.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-5 relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#082B4D] via-[#0B3C68] to-[#0072BC] text-white p-7 sm:p-8 shadow-2xl flex flex-col justify-between"
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-25"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 85% 15%, #C82032 0%, transparent 45%)",
                }}
              />

              <div className="relative space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C82032] text-white text-[11px] font-extrabold uppercase tracking-wide shadow-sm">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Flagship • Open 24 Hours</span>
                  </span>
                  <span className="text-xs font-bold text-sky-200">{flagship.beds}</span>
                </div>

                <div>
                  <h3 className="text-2xl font-extrabold text-white leading-snug">
                    {flagship.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-sky-100/90 mt-2 leading-relaxed">
                    {flagship.address}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {flagship.highlights.map((h) => (
                    <span
                      key={h}
                      className="px-3 py-1 rounded-xl bg-white/10 border border-white/15 text-xs font-semibold text-sky-50"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative mt-8 pt-5 border-t border-white/15 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-sky-200 font-semibold">24/7 Helpline</span>
                  <a
                    href={`tel:${flagship.phone.replace(/\s+/g, "")}`}
                    className="text-lg font-black text-white hover:text-rose-200"
                  >
                    {flagship.phone}
                  </a>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Link
                    to={`/book-appointment?branch=${flagship.id}`}
                    className="py-3 rounded-xl bg-[#C82032] hover:bg-[#A31827] text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-md transition-colors"
                  >
                    <CalendarCheck className="w-4 h-4" />
                    <span>Book Here</span>
                  </Link>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Meghana's+Rainbow+Hospital+New+Bustand+Praja+Vidyashala+Road+Wanaparthy+Telangana+509103"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <MapPin className="w-4 h-4" />
                    <span>Directions</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Regional Network Cards (2x2 Grid on Both Mobile & Desktop) */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-3 sm:gap-4">
            {BRANCHES.slice(1, 5).map((branch, idx) => (
              <motion.div
                key={branch.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                className="group rounded-2xl sm:rounded-3xl border border-slate-200/90 bg-white p-3.5 sm:p-5 hover:border-[#0072BC]/60 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-1.5 mb-2.5 sm:mb-3">
                    <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                      <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-[#EFF7FC] group-hover:bg-[#0072BC] text-[#0072BC] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                        <Building2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </div>
                      <span className="text-[11px] sm:text-xs font-extrabold text-[#0072BC] truncate">
                        {branch.city}
                      </span>
                    </div>
                    <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[11px] font-bold shrink-0">
                      {branch.beds}
                    </span>
                  </div>

                  <h3 className="text-xs sm:text-base font-extrabold text-[#0B3C68] group-hover:text-[#0072BC] transition-colors leading-snug">
                    {branch.name}
                  </h3>
                  <p className="hidden sm:block text-xs text-slate-500 mt-1 line-clamp-2">
                    {branch.address}
                  </p>

                  <div className="hidden sm:flex flex-wrap gap-1.5 mt-3">
                    {branch.highlights.slice(0, 2).map((h) => (
                      <span
                        key={h}
                        className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-50 border border-slate-100 text-slate-600"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-3 sm:mt-4 pt-2.5 sm:pt-3 border-t border-slate-100 flex items-center justify-between gap-1 text-[11px] sm:text-xs">
                  <a
                    href={`tel:${branch.phone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-1 font-bold text-[#C82032] hover:underline truncate"
                  >
                    <Phone className="w-3 h-3 shrink-0" />
                    <span className="truncate">{branch.phone}</span>
                  </a>
                  <Link
                    to={`/book-appointment?branch=${branch.id}`}
                    className="inline-flex items-center gap-0.5 font-extrabold text-[#0072BC] hover:text-[#C82032] transition-colors shrink-0"
                  >
                    <span>Book</span>
                    <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. PREVENTIVE HEALTH PACKAGES */}
      <section className="py-16 bg-[#EFF7FC] border-y border-sky-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#C82032]">
                Preventive Care
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B3C68] mt-1.5">
                Comprehensive Health Checkup Packages
              </h2>
            </div>
            <Link
              to="/health-packages"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0072BC] hover:text-[#C82032]"
            >
              <span>Compare All Packages</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="flex lg:grid lg:grid-cols-4 gap-3.5 sm:gap-6 overflow-x-auto lg:overflow-visible snap-x snap-mandatory pb-2 lg:pb-0 no-scrollbar">
            {HEALTH_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={`group w-[235px] sm:w-[270px] lg:w-auto shrink-0 snap-start rounded-2xl sm:rounded-3xl bg-white overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl ${
                  pkg.popular
                    ? "border-2 border-[#C82032] shadow-lg shadow-rose-900/10"
                    : "border border-slate-200 shadow-sm hover:border-[#0072BC]/60"
                }`}
              >
                <div>
                  <div
                    className={`p-3.5 sm:p-5 text-white ${
                      pkg.popular
                        ? "bg-gradient-to-r from-[#C82032] to-[#A31827]"
                        : "bg-gradient-to-r from-[#0B3C68] to-[#0072BC]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5 sm:mb-2 min-h-[20px]">
                      <span className="text-[10px] sm:text-[11px] font-bold text-white/85 uppercase tracking-wider">
                        {pkg.testsCount} Tests
                      </span>
                      {pkg.popular && (
                        <span className="px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[9px] sm:text-[10px] font-extrabold uppercase">
                          Popular
                        </span>
                      )}
                    </div>
                    <h3 className="text-sm sm:text-lg font-extrabold leading-snug">{pkg.name}</h3>
                    <p className="hidden sm:block text-xs text-white/80 mt-1 line-clamp-2">
                      {pkg.tagline}
                    </p>
                  </div>

                  <div className="p-3.5 sm:p-5">
                    <div className="flex items-baseline gap-2 pb-2.5 sm:pb-4 border-b border-slate-100">
                      <span
                        className={`text-xl sm:text-2xl font-black ${
                          pkg.popular ? "text-[#C82032]" : "text-[#0B3C68]"
                        }`}
                      >
                        {pkg.price}
                      </span>
                      <span className="text-[11px] sm:text-xs text-slate-400 line-through">
                        {pkg.originalPrice}
                      </span>
                      <span className="ml-auto px-1.5 sm:px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-[10px] sm:text-[11px] font-extrabold">
                        ~45% OFF
                      </span>
                    </div>

                    <ul className="mt-2.5 sm:mt-4 space-y-1.5 sm:space-y-2">
                      {pkg.inclusions.slice(0, 4).map((inc, idx) => (
                        <li
                          key={inc}
                          className={`${
                            idx >= 2 ? "hidden sm:flex" : "flex"
                          } items-start gap-1.5 sm:gap-2 text-[11px] sm:text-xs text-slate-600`}
                        >
                          <CheckCircle2
                            className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                              pkg.popular ? "text-[#C82032]" : "text-[#0072BC]"
                            }`}
                          />
                          <span className="line-clamp-1 sm:line-clamp-none">{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-3.5 pb-3.5 sm:px-5 sm:pb-5">
                  <Link
                    to={`/book-appointment?package=${pkg.id}`}
                    className={`w-full py-2.5 sm:py-3 rounded-xl text-white text-[11px] sm:text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                      pkg.popular
                        ? "bg-gradient-to-r from-[#C82032] to-[#A31827] hover:shadow-md"
                        : "bg-gradient-to-r from-[#0B3C68] to-[#0072BC] hover:shadow-md"
                    }`}
                  >
                    <span>Book Checkup</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. PATIENT TESTIMONIALS CAROUSEL */}
      <section
        className="py-16 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        onMouseEnter={() => setTestPaused(true)}
        onMouseLeave={() => setTestPaused(false)}
      >
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#C82032]">
            Patient Stories
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B3C68] mt-1.5">
            Trusted by Families Across India
          </h2>
        </div>

        <div className="max-w-3xl mx-auto bg-white rounded-3xl border border-slate-200 shadow-lg p-7 sm:p-10">
          <div className="flex items-center gap-1 text-amber-400 mb-4">
            {Array.from({ length: TESTIMONIALS[testIndex].rating }).map((_, idx) => (
              <Star key={idx} className="w-4 h-4 fill-amber-400" />
            ))}
          </div>

          <blockquote className="text-base sm:text-lg text-slate-700 leading-relaxed font-medium">
            &ldquo;{TESTIMONIALS[testIndex].quote}&rdquo;
          </blockquote>

          <div className="mt-6 pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="font-extrabold text-slate-900">
                {TESTIMONIALS[testIndex].patientName}
              </div>
              <div className="text-xs text-slate-500">
                {TESTIMONIALS[testIndex].location} • Treated under{" "}
                <span className="font-semibold text-[#0072BC]">
                  {TESTIMONIALS[testIndex].doctorName}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setTestIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
                }
                className="p-2 rounded-xl border border-slate-200 hover:bg-slate-50 cursor-pointer"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setTestPaused(!testPaused)}
                className="p-2 rounded-xl border border-slate-200 hover:bg-slate-50 cursor-pointer"
                aria-label={testPaused ? "Play testimonials" : "Pause testimonials"}
              >
                {testPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={() => setTestIndex((prev) => (prev + 1) % TESTIMONIALS.length)}
                className="p-2 rounded-xl border border-slate-200 hover:bg-slate-50 cursor-pointer"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 10. CONTACT ADDRESS & GOOGLE MAP LOCATION */}
      <section className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 items-stretch">
            {/* Left: Address & Contact Card */}
            <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200/90 p-7 sm:p-8 shadow-sm flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FDF2F3] text-[#C82032] text-[11px] font-extrabold uppercase tracking-[0.16em]">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Visit Us</span>
                </span>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B3C68] leading-tight">
                  Meghana Hospital, Wanaparthy
                </h2>

                <div className="space-y-3.5 pt-2 text-sm text-slate-600">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#EFF7FC] text-[#0072BC] flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                        Hospital Address
                      </div>
                      <p className="font-semibold text-slate-800 mt-0.5 leading-relaxed">
                        {HOSPITAL_CONTACT.corporateAddress}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#FDF2F3] text-[#C82032] flex items-center justify-center shrink-0">
                      <Siren className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                        24/7 Emergency &amp; Helpline
                      </div>
                      <a
                        href={`tel:${HOSPITAL_CONTACT.emergency.replace(/\s+/g, "")}`}
                        className="font-extrabold text-base text-[#C82032] hover:underline mt-0.5 inline-block"
                      >
                        {HOSPITAL_CONTACT.emergency}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                        Working Hours
                      </div>
                      <p className="font-semibold text-slate-800 mt-0.5">
                        Open 24 Hours (Monday – Sunday)
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Meghana's+Rainbow+Hospital+New+Bustand+Praja+Vidyashala+Road+Wanaparthy+Telangana+509103"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-4 rounded-xl bg-gradient-to-r from-[#0B3C68] to-[#0072BC] hover:opacity-95 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-md transition-all"
                >
                  <span>Get Directions</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <Link
                  to="/book-appointment"
                  className="py-3 px-4 rounded-xl bg-[#C82032] hover:bg-[#A31827] text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-md transition-all"
                >
                  <CalendarCheck className="w-3.5 h-3.5" />
                  <span>Book Appointment</span>
                </Link>
              </div>
            </div>

            {/* Right: Embedded Google Map */}
            <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-slate-200 shadow-lg bg-white min-h-[340px] sm:min-h-[390px]">
              <iframe
                title="Meghana Hospital Wanaparthy Google Map"
                src="https://maps.google.com/maps?q=Meghana's+Rainbow+Hospital+Wanaparthy+Telangana+509103&t=&z=16&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full min-h-[340px] sm:min-h-[390px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

