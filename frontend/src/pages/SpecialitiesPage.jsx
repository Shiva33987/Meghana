import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { SPECIALITIES } from "../data/hospitalData";
import { Oncology3D, Kidney3D } from "../components/Anatomical3DIcons";

const SPECIALITY_3D_MEDIA = {
  cardiology: { img: "/images/center/heart-vascular.jpg" },
  oncology: { Component: Oncology3D },
  neurosciences: { img: "/images/center/brain-nervous.jpg" },
  orthopaedics: { img: "/images/center/bones-movement.jpg" },
  gastroenterology: { img: "/images/center/digestive-health.jpg" },
  "nephrology-urology": { Component: Kidney3D },
  gynaecology: { img: "/images/center/women-health-portrait.jpg" },
  pulmonology: { img: "/images/center/respiratory-care.jpg" },
  emergency: { img: "/images/center/heart-vascular.jpg" },
  "general-medicine": { img: "/images/center/dermatology.jpg" },
  pediatrics: { img: "/images/center/women-health-portrait.jpg" },
  diagnostics: { img: "/images/center/ent-care.jpg" },
};

export default function SpecialitiesPage() {
  const [query, setQuery] = useState("");
  const [filterMode, setFilterMode] = useState("all");

  const filtered = SPECIALITIES.filter((s) => {
    if (s.slug === "oncology") return false;
    const matchesQuery =
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.shortDesc.toLowerCase().includes(query.toLowerCase()) ||
      (s.institute && s.institute.toLowerCase().includes(query.toLowerCase()));
    const matchesMode = filterMode === "all" || Boolean(s.featured);
    return matchesQuery && matchesMode;
  });

  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-20">
      {/* Executive Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#082B4D] via-[#0072BC] to-[#0B3C68] text-white pt-14 pb-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "radial-gradient(circle at 85% 20%, #C82032 0%, transparent 40%), radial-gradient(circle at 15% 80%, #38BDF8 0%, transparent 45%)",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-[11px] font-extrabold uppercase tracking-[0.18em] text-rose-200">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
              <span>Clinical Departments</span>
            </span>

            <h1 className="text-3xl sm:text-5xl font-extrabold mt-3 tracking-tight">
              Centres of Excellence &amp; Specialities
            </h1>
            <p className="text-sky-100 mt-3 text-sm sm:text-base leading-relaxed">
              Explore our super-specialty institutes and multi-disciplinary clinical departments
              equipped with 24/7 critical care and advanced surgical suites.
            </p>
          </motion.div>

          {/* Search & Filter Row */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="relative w-full max-w-md">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search speciality (e.g., Cardiology, Oncology, Knee)..."
                className="w-full pl-5 pr-12 py-3.5 rounded-full bg-white text-slate-900 text-sm shadow-xl focus:outline-none focus:ring-2 focus:ring-sky-300"
              />
              <span className="w-9 h-9 rounded-full bg-[#C82032] text-white flex items-center justify-center absolute right-1.5 top-1/2 -translate-y-1/2 pointer-events-none">
                <Search className="w-4 h-4" />
              </span>
            </div>

            <div className="inline-flex p-1 rounded-2xl bg-white/15 backdrop-blur-md border border-white/20 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setFilterMode("all")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  filterMode === "all"
                    ? "bg-white text-[#0B3C68] shadow-sm"
                    : "text-white hover:bg-white/10"
                }`}
              >
                All 12 Departments
              </button>
              <button
                type="button"
                onClick={() => setFilterMode("featured")}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  filterMode === "featured"
                    ? "bg-[#C82032] text-white shadow-sm"
                    : "text-white hover:bg-white/10"
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>5 Flagship Institutes</span>
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Cards Grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 sm:-mt-8">
        {filtered.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-md">
            <p className="text-slate-600 font-semibold">
              No specialities matched &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setFilterMode("all");
              }}
              className="mt-3 text-sm font-bold text-[#0072BC] hover:underline cursor-pointer"
            >
              Reset Search
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
            {filtered.map((spec, idx) => (
              <motion.div
                key={spec.slug}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                  transition: { duration: 0.2, delay: 0, ease: "easeOut" },
                }}
                whileTap={{ scale: 0.98 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.4,
                  delay: (idx % 3) * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="h-full"
              >
                <Link
                  to={`/specialities/${spec.slug}`}
                  className="group h-full bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 hover:border-[#0072BC] shadow-sm hover:shadow-2xl hover:shadow-[#0072BC]/20 transition-all duration-200 overflow-hidden flex flex-col justify-between"
                >
                  {/* Top Accent Line (Expands on Hover) */}
                  <div
                    className={`h-1 sm:h-1.5 group-hover:h-2 w-full transition-all duration-200 ${
                      spec.featured
                        ? "bg-gradient-to-r from-[#C82032] via-[#0072BC] to-[#0B3C68]"
                        : "bg-gradient-to-r from-[#0072BC] to-[#0B3C68]"
                    }`}
                  />

                  <div className="p-3.5 sm:p-6 flex-1 flex flex-col justify-between transition-colors duration-200 group-hover:bg-[#EFF7FC]/70">
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2.5 sm:mb-4">
                        {/* Related 3D Organ Visual with Zoom & Tilt on Hover */}
                        <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-2xl bg-[#F8FAFC] group-hover:bg-white group-hover:shadow-md flex items-center justify-center overflow-hidden shrink-0 transition-all duration-200">
                          {(() => {
                            const media = SPECIALITY_3D_MEDIA[spec.slug];
                            if (media?.img) {
                              return (
                                <img
                                  src={media.img}
                                  alt={spec.name}
                                  className="w-full h-full object-contain mix-blend-multiply p-1 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3"
                                  loading="lazy"
                                />
                              );
                            }
                            if (media?.Component) {
                              const Organ = media.Component;
                              return (
                                <Organ className="w-12 h-12 sm:w-16 sm:h-16 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3" />
                              );
                            }
                            return null;
                          })()}
                        </div>

                        <div className="flex items-center gap-1.5 sm:gap-2">
                          {spec.featured && (
                            <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full bg-[#FDF2F3] border border-rose-200/70 text-[#C82032] text-[10px] font-extrabold uppercase tracking-wide">
                              Institute
                            </span>
                          )}
                          <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#EFF7FC] group-hover:bg-[#0072BC] text-[#0072BC] group-hover:text-white text-[10px] sm:text-[11px] font-extrabold flex items-center justify-center transition-all duration-300 group-hover:scale-110">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                        </div>
                      </div>

                      {spec.institute && (
                        <p className="hidden sm:block text-[11px] font-extrabold text-[#C82032] mb-1">
                          {spec.institute}
                        </p>
                      )}
                      <h2 className="text-xs sm:text-lg font-extrabold text-[#0B3C68] group-hover:text-[#0072BC] transition-colors leading-snug">
                        {spec.name}
                      </h2>
                      <p className="text-[11px] sm:text-sm text-slate-600 mt-1.5 sm:mt-2 leading-relaxed line-clamp-2 sm:line-clamp-none">
                        {spec.shortDesc}
                      </p>

                      {/* Key Procedures Preview (Desktop) */}
                      <div className="hidden sm:flex mt-4 flex-wrap gap-1.5">
                        {spec.procedures.slice(0, 2).map((proc) => (
                          <span
                            key={proc}
                            className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-100 text-[11px] font-semibold text-slate-700"
                          >
                            {proc}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-3 sm:mt-5 pt-2.5 sm:pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] sm:text-xs font-extrabold text-[#0072BC] group-hover:text-[#C82032] transition-colors">
                      <span className="sm:hidden">Explore</span>
                      <span className="hidden sm:inline">View Treatments &amp; Doctors</span>
                      <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#EFF7FC] group-hover:bg-[#C82032] text-[#0072BC] group-hover:text-white flex items-center justify-center transition-all">
                        <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
