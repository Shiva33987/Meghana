import React, { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, Siren, ShieldCheck, CalendarCheck } from "lucide-react";
import { BRANCHES } from "../data/hospitalData";

export default function BranchesPage() {
  const [city, setCity] = useState("all");
  const cities = ["all", ...Array.from(new Set(BRANCHES.map((b) => b.city)))];

  const filtered = city === "all" ? BRANCHES : BRANCHES.filter((b) => b.city === city);

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      <section className="bg-gradient-to-r from-[#0B3C68] to-[#0072BC] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-rose-300">
            Hospital Locations
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold mt-1.5">
            Meghana Hospital Branches
          </h1>
          <p className="text-sky-100 mt-2 max-w-2xl text-sm sm:text-base">
            Multi-specialty tertiary care hospitals and dedicated oncology centres across
            Wanaparthy, Hyderabad, and Telangana.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {cities.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCity(c)}
                className={`px-4 py-2 rounded-xl text-xs font-bold capitalize transition-colors cursor-pointer ${
                  city === c
                    ? "bg-[#C82032] text-white"
                    : "bg-white/15 text-white hover:bg-white/25"
                }`}
              >
                {c === "all" ? "All Cities" : c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((branch) => (
          <div
            key={branch.id}
            id={branch.id}
            className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-xs flex flex-col justify-between"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFF7FC] text-[#0072BC] text-xs font-bold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{branch.accreditation}</span>
                </span>
                <span className="text-xs font-bold text-slate-500">{branch.beds}</span>
              </div>

              <h2 className="text-xl font-extrabold text-[#0B3C68]">{branch.name}</h2>
              <p className="text-xs font-bold text-[#C82032] mt-0.5">
                {branch.area}, {branch.city}
              </p>

              <div className="mt-4 flex items-start gap-2.5 text-sm text-slate-600">
                <MapPin className="w-4 h-4 text-[#0072BC] shrink-0 mt-1" />
                <span>{branch.address}</span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {branch.highlights.map((h) => (
                  <span
                    key={h}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold"
                  >
                    {h}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-1 text-xs">
                <div className="flex items-center gap-1.5 font-bold text-slate-800">
                  <Phone className="w-3.5 h-3.5 text-[#0072BC]" />
                  <span>Helpline: {branch.phone}</span>
                </div>
                <div className="flex items-center gap-1.5 font-bold text-[#C82032]">
                  <Siren className="w-3.5 h-3.5" />
                  <span>24/7 Emergency: {branch.emergencyPhone}</span>
                </div>
              </div>

              <Link
                to={`/book-appointment?branch=${branch.id}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0072BC] hover:bg-[#0B3C68] text-white text-xs font-bold transition-colors"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>Book at Branch</span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

