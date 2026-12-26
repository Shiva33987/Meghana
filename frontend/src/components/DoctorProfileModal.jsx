import React from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Stethoscope,
  MapPin,
  Clock,
  CalendarCheck,
  Award,
  Languages,
  Star,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";

export function DoctorProfileModal({ doctor, onClose }) {
  return (
    <AnimatePresence>
      {doctor && (
        <motion.div
          key="doctor-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${doctor.name} Profile`}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl shadow-2xl border border-slate-200 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            {/* Top Gradient Banner */}
            <div className="relative bg-gradient-to-r from-[#0B3C68] via-[#0072BC] to-[#0B3C68] p-6 sm:p-8 text-white">
              <button
                type="button"
                onClick={onClose}
                className="absolute top-4 right-4 p-2 rounded-xl bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
                aria-label="Close profile"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                <div className="w-20 h-20 rounded-full overflow-hidden shadow-xl ring-4 ring-white/30 bg-slate-100 shrink-0 flex items-center justify-center">
                  {doctor.image ? (
                    <img
                      src={doctor.image}
                      alt={doctor.name}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <span className="font-black text-2xl text-[#0072BC]">{doctor.initials}</span>
                  )}
                </div>

                <div className="space-y-1">
                  <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-white/15 text-[11px] font-bold text-sky-100">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
                    <span>Verified Senior Specialist</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white">{doctor.name}</h2>
                  <p className="text-sm font-semibold text-sky-100">{doctor.designation}</p>
                  <p className="text-xs text-sky-200">{doctor.qualification}</p>
                </div>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8 space-y-6">
              {/* Quick Stats Row */}
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-slate-100 text-center">
                  <div className="text-xs text-slate-500 font-semibold">Experience</div>
                  <div className="text-base font-extrabold text-[#0B3C68] mt-0.5">
                    {doctor.experience}
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-slate-100 text-center">
                  <div className="text-xs text-slate-500 font-semibold">Consultation</div>
                  <div className="text-base font-extrabold text-[#C82032] mt-0.5">
                    {doctor.fee || "₹650"}
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-slate-100 text-center">
                  <div className="text-xs text-slate-500 font-semibold">Patient Rating</div>
                  <div className="text-base font-extrabold text-amber-600 mt-0.5 inline-flex items-center gap-1">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    <span>{doctor.rating || "4.9"}</span>
                  </div>
                </div>
              </div>

              {/* Bio */}
              <div>
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">
                  Clinical Biography
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">{doctor.bio}</p>
              </div>

              {/* Areas of Expertise */}
              {doctor.expertise && (
                <div>
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2.5">
                    Areas of Expertise
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {doctor.expertise.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#EFF7FC] text-[#0B3C68] text-xs font-bold"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#0072BC] shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Schedule, Location & Languages */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2.5 text-xs text-slate-700">
                <div className="flex items-center gap-2.5">
                  <Stethoscope className="w-4 h-4 text-[#C82032] shrink-0" />
                  <span>
                    <strong>Department:</strong> {doctor.specialityName}
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-[#0072BC] shrink-0" />
                  <span>
                    <strong>Hospital Branch:</strong> {doctor.branchName}
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>
                    <strong>OPD Timings:</strong> {doctor.availability}
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Languages className="w-4 h-4 text-slate-500 shrink-0" />
                  <span>
                    <strong>Languages:</strong> {doctor.languages.join(", ")}
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Award className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>
                    <strong>Credentials:</strong> {doctor.qualification}
                  </span>
                </div>
              </div>

              {/* Action Footer */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="sm:w-1/3 py-3 rounded-xl border border-slate-300 text-slate-700 font-bold text-sm hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Close
                </button>
                <Link
                  to={`/book-appointment?doctor=${doctor.id}`}
                  onClick={onClose}
                  className="sm:w-2/3 py-3 rounded-xl bg-gradient-to-r from-[#C82032] to-[#A31827] hover:opacity-95 text-white font-bold text-sm shadow-lg flex items-center justify-center gap-2 transition-all"
                >
                  <CalendarCheck className="w-4 h-4" />
                  <span>Book Appointment with {doctor.name}</span>
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

