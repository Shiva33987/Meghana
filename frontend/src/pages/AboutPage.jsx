import React from "react";
import { Link } from "react-router-dom";
import { ShieldCheck, HeartHandshake, Award, Users, Building2, CheckCircle2 } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="bg-white">
      <section className="bg-gradient-to-r from-[#0B3C68] to-[#0072BC] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-rose-300">
            About Meghana Hospital
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold mt-2">
            Healing Hands, Compassionate Hearts
          </h1>
          <p className="text-sky-100 mt-4 max-w-2xl text-base sm:text-lg leading-relaxed">
            Meghana Hospital (Meghana&apos;s Rainbow Hospital) is committed to bridging advanced
            medical technology with ethical, affordable, and patient-first 24/7 care.
          </p>
        </div>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-5">
          <h2 className="text-3xl font-extrabold text-[#0B3C68]">Our Mission &amp; Vision</h2>
          <p className="text-slate-600 leading-relaxed">
            Every Meghana Hospital centre is built around a 24/7 multispecialty safety net—combining
            Cardiology, Oncology, Neurosciences, Robotic Orthopaedics, Critical Care, and Organ
            Transplant expertise under one roof.
          </p>
          <div className="space-y-3">
            {[
              "Ethical medical practices with transparent treatment plans and pricing",
              "24/7 Emergency, Trauma, Stroke & Cardiac Cath Lab readiness",
              "Evidence-based multidisciplinary Tumour Boards for oncology patients",
              "Infection-controlled modular operating theatres and Level-III NICUs",
            ].map((item) => (
              <div key={item} className="flex items-start gap-2.5 text-sm font-semibold text-slate-800">
                <CheckCircle2 className="w-5 h-5 text-[#C82032] shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
          <div className="pt-3 flex gap-3">
            <Link
              to="/doctors"
              className="px-5 py-3 rounded-xl bg-[#0072BC] text-white font-bold text-sm hover:bg-[#0B3C68] transition-colors"
            >
              Meet Our Doctors
            </Link>
            <Link
              to="/book-appointment"
              className="px-5 py-3 rounded-xl bg-[#C82032] text-white font-bold text-sm hover:bg-[#A31827] transition-colors"
            >
              Book Appointment
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {[
            { icon: ShieldCheck, title: "NABH Standards", desc: "Stringent patient safety & clinical quality benchmarks." },
            { icon: HeartHandshake, title: "Patient-First Ethos", desc: "Compassionate care from admission through recovery." },
            { icon: Users, title: "500+ Specialists", desc: "Senior consultants across 70+ medical disciplines." },
            { icon: Building2, title: "Open 24 Hours", desc: "Round-the-clock emergency, ICU & maternity support." },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.title} className="p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200">
                <Icon className="w-7 h-7 text-[#0072BC] mb-3" />
                <h3 className="font-extrabold text-slate-900">{card.title}</h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{card.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="py-14 bg-[#EFF7FC] border-t border-sky-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Award className="w-10 h-10 text-[#C82032] mx-auto mb-3" />
          <h2 className="text-2xl font-extrabold text-[#0B3C68]">
            Recognised for Clinical Excellence &amp; Patient Safety
          </h2>
          <p className="text-slate-600 mt-2 max-w-xl mx-auto text-sm">
            5.0★ Rated Patient Care • Open 24 Hours • NABL Standard Diagnostics •
            24/7 Empanelled Cashless Insurance Desk
          </p>
        </div>
      </section>
    </div>
  );
}

