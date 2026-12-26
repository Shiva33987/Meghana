import React from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle2,
  CalendarCheck,
  Sparkles,
  HeartPulse,
  ShieldCheck,
  Activity,
  ArrowRight,
  Clock,
} from "lucide-react";
import { HEALTH_PACKAGES } from "../data/hospitalData";

const PACKAGE_ICONS = {
  "master-wellness": Sparkles,
  "cardiac-shield": HeartPulse,
  "women-wellness": ShieldCheck,
  "cancer-screening": Activity,
};

export default function HealthPackagesPage() {
  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-20">
      <section className="bg-gradient-to-r from-[#0B3C68] via-[#0072BC] to-[#0B3C68] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-[11px] font-extrabold uppercase tracking-[0.18em] text-rose-200">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Preventive Healthcare</span>
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold mt-2.5">
            Preventive Health Checkup Packages
          </h1>
          <p className="text-sky-100 mt-2 max-w-2xl text-sm sm:text-base">
            Early detection saves lives. Choose a curated health screening package with same-day
            digital reports and senior physician consultation.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 flex lg:grid lg:grid-cols-4 gap-3.5 sm:gap-5 overflow-x-auto lg:overflow-visible snap-x snap-mandatory pb-3 lg:pb-0 no-scrollbar">
        {HEALTH_PACKAGES.map((pkg) => {
          const Icon = PACKAGE_ICONS[pkg.id] || Sparkles;
          const isPopular = Boolean(pkg.popular);

          return (
            <div
              key={pkg.id}
              className={`group w-[235px] sm:w-[270px] lg:w-auto shrink-0 snap-start bg-white rounded-2xl sm:rounded-3xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl ${
                isPopular
                  ? "border-2 border-[#C82032] shadow-xl shadow-rose-900/10"
                  : "border border-slate-200/90 shadow-md hover:border-[#0072BC]/60"
              }`}
            >
              <div>
                {/* Colored Gradient Card Header */}
                <div
                  className={`p-6 sm:p-7 text-white relative overflow-hidden ${
                    isPopular
                      ? "bg-gradient-to-r from-[#C82032] via-[#B81C2D] to-[#961422]"
                      : "bg-gradient-to-r from-[#0B3C68] via-[#0062A3] to-[#0072BC]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm text-[11px] font-bold text-white">
                      <Icon className="w-3.5 h-3.5" />
                      <span>{pkg.idealFor}</span>
                    </span>

                    {isPopular && (
                      <span className="px-3 py-1 rounded-full bg-amber-400 text-slate-950 text-[11px] font-extrabold uppercase tracking-wide shadow-sm">
                        Most Popular
                      </span>
                    )}
                  </div>

                  <h2 className="text-xl sm:text-2xl font-extrabold text-white">{pkg.name}</h2>
                  <p className="text-xs sm:text-sm text-white/85 mt-1">{pkg.tagline}</p>
                </div>

                {/* Pricing & Parameters Strip */}
                <div className="px-6 sm:px-7 py-4 bg-slate-50/90 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-baseline gap-2.5">
                    <span
                      className={`text-3xl font-black ${
                        isPopular ? "text-[#C82032]" : "text-[#0B3C68]"
                      }`}
                    >
                      {pkg.price}
                    </span>
                    <span className="text-sm text-slate-400 line-through font-medium">
                      {pkg.originalPrice}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[11px] font-extrabold">
                      ~45% OFF
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-extrabold text-[#0072BC] shadow-2xs">
                    <Clock className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{pkg.testsCount} Tests Included</span>
                  </span>
                </div>

                {/* Inclusions Grid */}
                <div className="p-6 sm:p-7">
                  <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 mb-3.5">
                    Package Inclusions
                  </h3>
                  <ul className="grid sm:grid-cols-2 gap-2.5">
                    {pkg.inclusions.map((inc) => (
                      <li
                        key={inc}
                        className="flex items-start gap-2 p-2.5 rounded-xl bg-slate-50/80 border border-slate-100 text-xs font-semibold text-slate-700"
                      >
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isPopular ? "text-[#C82032]" : "text-[#0072BC]"
                          }`}
                        />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Footer */}
              <div className="px-6 sm:px-7 pb-6 sm:pb-7">
                <Link
                  to={`/book-appointment?package=${pkg.id}`}
                  className={`w-full py-3.5 rounded-xl text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-all ${
                    isPopular
                      ? "bg-gradient-to-r from-[#C82032] to-[#A31827] hover:shadow-lg hover:shadow-rose-900/20"
                      : "bg-gradient-to-r from-[#0B3C68] to-[#0072BC] hover:shadow-lg hover:shadow-sky-900/20"
                  }`}
                >
                  <CalendarCheck className="w-4 h-4" />
                  <span>Book This Package</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
