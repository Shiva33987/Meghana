import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CheckCircle2, CalendarCheck, ArrowLeft } from "lucide-react";
import { SPECIALITIES, DOCTORS } from "../data/hospitalData";
import { SpecialityIcon } from "../components/SpecialityIcon";
import { DoctorCard } from "../components/DoctorCard";
import { DoctorProfileModal } from "../components/DoctorProfileModal";

export default function SpecialityDetailPage() {
  const { slug } = useParams();
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const spec = SPECIALITIES.find((s) => s.slug === slug);

  if (!spec) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-extrabold text-[#0B3C68]">Speciality Not Found</h1>
        <Link to="/specialities" className="mt-4 inline-block text-sm font-bold text-[#0072BC] hover:underline">
          ← Back to All Specialities
        </Link>
      </div>
    );
  }

  const relatedDoctors = DOCTORS.filter((d) => d.specialitySlug === spec.slug);

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      <section className="bg-gradient-to-r from-[#0B3C68] to-[#0072BC] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/specialities"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-200 hover:text-white mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All Specialities</span>
          </Link>

          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
              <SpecialityIcon name={spec.iconName} className="w-7 h-7 text-white" />
            </div>
            <div>
              {spec.institute && (
                <p className="text-xs font-extrabold uppercase tracking-wider text-rose-300">
                  {spec.institute}
                </p>
              )}
              <h1 className="text-3xl sm:text-4xl font-extrabold mt-1">{spec.name}</h1>
              <p className="text-sky-100 mt-3 max-w-3xl text-sm sm:text-base leading-relaxed">
                {spec.fullDesc}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-10">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
              <h2 className="text-xl font-extrabold text-[#0B3C68] mb-4">
                Key Procedures &amp; Treatments
              </h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {spec.procedures.map((proc) => (
                  <div
                    key={proc}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-[#F8FAFC] border border-slate-100"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#C82032] shrink-0 mt-0.5" />
                    <span className="text-sm font-semibold text-slate-800">{proc}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
              <h2 className="text-xl font-extrabold text-[#0B3C68] mb-4">Department Highlights</h2>
              <div className="flex flex-wrap gap-2.5">
                {spec.highlights.map((h) => (
                  <span
                    key={h}
                    className="px-3.5 py-2 rounded-xl bg-[#EFF7FC] text-[#0072BC] text-xs font-bold"
                  >
                    {h}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div>
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sticky top-28">
              <h3 className="text-lg font-extrabold text-[#0B3C68] mb-3">
                Book a Consultation
              </h3>
              <p className="text-xs text-slate-600 mb-4">
                Schedule an OPD appointment or second opinion with our {spec.name} specialists.
              </p>
              <Link
                to={`/book-appointment?speciality=${spec.slug}`}
                className="w-full py-3 rounded-xl bg-[#C82032] hover:bg-[#A31827] text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>Book Appointment</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Department Specialists with View Profile & Book Now */}
        {relatedDoctors.length > 0 && (
          <div>
            <div className="mb-6">
              <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#C82032]">
                Department Team
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B3C68] mt-1">
                {spec.name} Specialists
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedDoctors.map((doc) => (
                <DoctorCard
                  key={doc.id}
                  doctor={doc}
                  onViewProfile={(d) => setSelectedDoctor(d)}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      <DoctorProfileModal
        doctor={selectedDoctor}
        onClose={() => setSelectedDoctor(null)}
      />
    </div>
  );
}
