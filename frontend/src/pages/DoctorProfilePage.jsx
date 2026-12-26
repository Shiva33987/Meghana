import React from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Stethoscope,
  MapPin,
  Clock,
  CalendarCheck,
  Award,
  Languages,
  Star,
  CheckCircle2,
  ShieldCheck,
  Phone,
  Share2,
  GraduationCap,
  Quote,
} from "lucide-react";
import { DOCTORS, HOSPITAL_CONTACT } from "../data/hospitalData";
import { DoctorCard } from "../components/DoctorCard";

const QUICK_SLOTS = ["10:30 AM", "12:00 PM", "04:00 PM"];

export default function DoctorProfilePage() {
  const { id } = useParams();
  const doctor = DOCTORS.find((d) => d.id === id);

  if (!doctor) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-extrabold text-[#0B3C68]">Doctor Profile Not Found</h1>
        <Link
          to="/doctors"
          className="mt-4 inline-block text-sm font-bold text-[#0072BC] hover:underline"
        >
          ← Back to All Doctors
        </Link>
      </div>
    );
  }

  const peers = DOCTORS.filter((d) => d.id !== doctor.id).slice(0, 2);

  const handleShare = () => {
    const text = `${doctor.name} — ${doctor.designation} at ${doctor.branchName}`;
    if (navigator.share) {
      navigator.share({ title: doctor.name, text, url: window.location.href }).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
  };

  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-20">
      {/* Executive Profile Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#082B4D] via-[#0072BC] to-[#0B3C68] text-white pt-10 pb-16 sm:pt-12 sm:pb-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "radial-gradient(circle at 85% 20%, #C82032 0%, transparent 40%), radial-gradient(circle at 15% 85%, #38BDF8 0%, transparent 45%)",
          }}
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 mb-6">
            <Link
              to="/doctors"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-bold text-sky-100 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to All Doctors</span>
            </Link>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-bold text-white transition-colors cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share Profile</span>
            </button>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-8"
          >
            {/* Glowing Portrait */}
            <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full p-1.5 bg-gradient-to-br from-sky-300 via-white/70 to-[#C82032] shadow-2xl shrink-0">
              <div className="w-full h-full rounded-full overflow-hidden bg-slate-100 border-2 border-white flex items-center justify-center">
                {doctor.image ? (
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <span className="font-black text-3xl text-[#0072BC]">{doctor.initials}</span>
                )}
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-xs font-bold text-sky-100">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
                  <span>Verified Senior Specialist</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C82032] text-xs font-bold text-white shadow-sm">
                  <span>{doctor.specialityName.split("&")[0].trim()}</span>
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                {doctor.name}
              </h1>
              <p className="text-base sm:text-lg font-semibold text-sky-100">
                {doctor.designation}
              </p>
              <p className="text-xs sm:text-sm text-sky-200 font-medium">{doctor.qualification}</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 space-y-12">
        <div className="grid lg:grid-cols-12 gap-7 items-start">
          {/* Left 8 Columns: Portfolio Details */}
          <div className="lg:col-span-8 space-y-6">
            {/* Key Metrics Strip */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-md text-center border-t-4 border-t-[#0072BC]">
                <div className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">
                  Experience
                </div>
                <div className="text-lg sm:text-2xl font-black text-[#0B3C68] mt-1">
                  {doctor.experience}
                </div>
              </div>
              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-md text-center border-t-4 border-t-[#C82032]">
                <div className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">
                  Consultation
                </div>
                <div className="text-lg sm:text-2xl font-black text-[#C82032] mt-1">
                  {doctor.fee || "₹600"}
                </div>
              </div>
              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-md text-center border-t-4 border-t-amber-400">
                <div className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">
                  Patient Rating
                </div>
                <div className="text-lg sm:text-2xl font-black text-amber-600 mt-1 inline-flex items-center gap-1">
                  <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-amber-400 text-amber-400" />
                  <span>{doctor.rating || "4.9"}</span>
                </div>
              </div>
            </div>

            {/* Clinical Biography */}
            <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-sm">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-8 h-8 rounded-xl bg-[#EFF7FC] text-[#0072BC] flex items-center justify-center">
                  <Stethoscope className="w-4 h-4" />
                </div>
                <h2 className="text-lg font-extrabold text-[#0B3C68]">Clinical Biography</h2>
              </div>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{doctor.bio}</p>
            </div>

            {/* Areas of Expertise */}
            {doctor.expertise && (
              <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-sm">
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="w-8 h-8 rounded-xl bg-[#FDF2F3] text-[#C82032] flex items-center justify-center">
                    <Award className="w-4 h-4" />
                  </div>
                  <h2 className="text-lg font-extrabold text-[#0B3C68]">
                    Areas of Clinical Expertise
                  </h2>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  {doctor.expertise.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-[#F8FAFC] border border-slate-200/70 hover:border-[#0072BC]/40 hover:bg-[#EFF7FC]/60 text-[#0B3C68] text-xs sm:text-sm font-bold transition-colors"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#0072BC] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Academic & Career Milestones */}
            <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-sm">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-8 h-8 rounded-xl bg-[#EFF7FC] text-[#0072BC] flex items-center justify-center">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <h2 className="text-lg font-extrabold text-[#0B3C68]">
                  Qualifications &amp; Clinical Roles
                </h2>
              </div>

              <div className="space-y-4 border-l-2 border-[#EFF7FC] pl-5 ml-3">
                <div className="relative">
                  <span className="absolute -left-[27px] top-1 w-3 h-3 rounded-full bg-[#C82032] ring-4 ring-white" />
                  <div className="text-sm font-extrabold text-slate-900">{doctor.designation}</div>
                  <div className="text-xs text-[#0072BC] font-semibold mt-0.5">
                    {doctor.branchName} • Present
                  </div>
                </div>
                <div className="relative">
                  <span className="absolute -left-[27px] top-1 w-3 h-3 rounded-full bg-[#0072BC] ring-4 ring-white" />
                  <div className="text-sm font-extrabold text-slate-900">{doctor.qualification}</div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    Recognised Medical Council Registration • {doctor.experience} Practice
                  </div>
                </div>
              </div>
            </div>

            {/* Verified Patient Feedback */}
            <div className="bg-gradient-to-r from-[#EFF7FC] to-[#FDF2F3] rounded-3xl border border-slate-200/80 p-6 sm:p-7">
              <div className="flex items-start gap-3">
                <Quote className="w-7 h-7 text-[#0072BC] shrink-0 opacity-60" />
                <div>
                  <p className="text-sm text-slate-700 italic leading-relaxed">
                    &ldquo;{doctor.name} explained every step of the diagnosis and treatment clearly
                    with utmost patience. Truly grateful for the compassionate care at Meghana
                    Hospital.&rdquo;
                  </p>
                  <div className="mt-2.5 flex items-center gap-2 text-xs font-bold text-[#0B3C68]">
                    <span>Verified Patient Review</span>
                    <span className="text-amber-500">★★★★★</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right 4 Columns: Sticky OPD & Instant Booking Card */}
          <div className="lg:col-span-4 bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xl space-y-5 lg:sticky lg:top-28">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
              <h2 className="text-base font-extrabold text-[#0B3C68]">OPD &amp; Instant Slot</h2>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold">
                Available
              </span>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-slate-700">
              <div className="flex items-start gap-2.5">
                <Stethoscope className="w-4 h-4 text-[#C82032] shrink-0 mt-0.5" />
                <div>
                  <div className="text-[11px] font-bold uppercase text-slate-400">Department</div>
                  <Link
                    to={`/specialities/${doctor.specialitySlug}`}
                    className="font-bold text-[#0072BC] hover:underline"
                  >
                    {doctor.specialityName}
                  </Link>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#0072BC] shrink-0 mt-0.5" />
                <div>
                  <div className="text-[11px] font-bold uppercase text-slate-400">Branch</div>
                  <div className="font-semibold text-slate-800">{doctor.branchName}</div>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <div className="text-[11px] font-bold uppercase text-slate-400">OPD Timings</div>
                  <div className="font-semibold text-slate-800">{doctor.availability}</div>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Languages className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                <div>
                  <div className="text-[11px] font-bold uppercase text-slate-400">Languages</div>
                  <div className="font-semibold text-slate-800">{doctor.languages.join(", ")}</div>
                </div>
              </div>
            </div>

            {/* Quick Available Slots */}
            <div className="pt-2 border-t border-slate-100">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 mb-2">
                Next Available Slots
              </div>
              <div className="grid grid-cols-3 gap-2">
                {QUICK_SLOTS.map((slot) => (
                  <Link
                    key={slot}
                    to={`/book-appointment?doctor=${doctor.id}`}
                    className="py-2 rounded-xl bg-[#EFF7FC] hover:bg-[#0072BC] text-[#0072BC] hover:text-white text-[11px] font-bold text-center transition-colors"
                  >
                    {slot}
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-1 space-y-2.5">
              <Link
                to={`/book-appointment?doctor=${doctor.id}`}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#C82032] to-[#A31827] hover:opacity-95 text-white font-bold text-sm shadow-lg flex items-center justify-center gap-2 transition-all"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>Book Appointment</span>
              </Link>
              <a
                href={`tel:${HOSPITAL_CONTACT.helpline.replace(/\s+/g, "")}`}
                className="w-full py-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-[#EFF7FC] text-[#0072BC] font-bold text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Helpline: {HOSPITAL_CONTACT.helpline}</span>
              </a>
            </div>
          </div>
        </div>

        {/* More Specialists */}
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B3C68] mb-5">
            Other Senior Specialists
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {peers.map((peer) => (
              <DoctorCard key={peer.id} doctor={peer} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
