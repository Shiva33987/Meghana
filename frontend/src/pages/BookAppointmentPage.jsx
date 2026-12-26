import React, { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import {
  CalendarCheck,
  CheckCircle2,
  Clock,
  User,
  Phone,
  ShieldCheck,
  MapPin,
  Stethoscope,
  Sparkles,
  Plus,
} from "lucide-react";
import { BRANCHES, DOCTORS, HEALTH_PACKAGES, SPECIALITIES } from "../data/hospitalData";

const TIME_SLOTS = [
  "09:30 AM",
  "10:30 AM",
  "11:30 AM",
  "02:30 PM",
  "04:00 PM",
  "05:30 PM",
];

export default function BookAppointmentPage() {
  const [searchParams] = useSearchParams();
  const initialDoctor = searchParams.get("doctor") || "";
  const initialBranch = searchParams.get("branch") || BRANCHES[0].id;
  const initialSpec = searchParams.get("speciality") || "";
  const initialPackage = searchParams.get("package") || "";

  const matchedDoc = DOCTORS.find((d) => d.id === initialDoctor);

  const [visitType, setVisitType] = useState(initialPackage ? "package" : "opd");
  const [branchId, setBranchId] = useState(matchedDoc ? matchedDoc.branchId : initialBranch);
  const [specialitySlug, setSpecialitySlug] = useState(
    matchedDoc ? matchedDoc.specialitySlug : initialSpec || SPECIALITIES[0].slug
  );
  const [doctorId, setDoctorId] = useState(initialDoctor);
  const [packageId, setPackageId] = useState(initialPackage || HEALTH_PACKAGES[0].id);
  const [date, setDate] = useState("2026-12-28");
  const [slot, setSlot] = useState("10:30 AM");
  const [patientName, setPatientName] = useState("");
  const [phone, setPhone] = useState("");
  const [showNote, setShowNote] = useState(false);
  const [notes, setNotes] = useState("");
  const [bookingId, setBookingId] = useState(null);

  const selectedBranch = BRANCHES.find((b) => b.id === branchId) || BRANCHES[0];
  const selectedDoctor = DOCTORS.find((d) => d.id === doctorId);
  const selectedPackage = HEALTH_PACKAGES.find((p) => p.id === packageId);
  const selectedSpec = SPECIALITIES.find((s) => s.slug === specialitySlug);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!patientName.trim() || !phone.trim()) return;
    setBookingId(`MGH-${Math.floor(100000 + Math.random() * 900000)}`);
  };

  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-16">
      {/* Compact Header */}
      <section className="bg-gradient-to-r from-[#0B3C68] via-[#0072BC] to-[#0B3C68] text-white py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-rose-300">
              Instant Scheduling
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold mt-1">Book an Appointment</h1>
          </div>
          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-sky-100 self-start sm:self-auto">
            <ShieldCheck className="w-4 h-4 text-emerald-300" />
            <span>Zero Pre-Payment • Instant Confirmation</span>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-5">
        {bookingId ? (
          <div className="max-w-xl mx-auto bg-white rounded-3xl border border-slate-200 shadow-xl p-8 text-center">
            <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-3">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-600">
              Appointment Confirmed
            </span>
            <h2 className="text-2xl font-extrabold text-[#0B3C68] mt-1">
              Thank You, {patientName}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1.5">
              SMS confirmation sent to <strong>{phone}</strong>.
            </p>

            <div className="mt-5 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-left space-y-2 text-xs sm:text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Booking ID</span>
                <span className="font-extrabold text-[#C82032]">{bookingId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Branch</span>
                <span className="font-bold text-slate-900">{selectedBranch.area}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">
                  {visitType === "package" ? "Health Package" : "Consultation"}
                </span>
                <span className="font-bold text-[#0072BC]">
                  {visitType === "package"
                    ? selectedPackage?.name
                    : selectedDoctor
                    ? selectedDoctor.name
                    : selectedSpec?.name}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Date &amp; Slot</span>
                <span className="font-bold text-slate-900">
                  {date} • {slot}
                </span>
              </div>
            </div>

            <div className="mt-6 flex justify-center gap-3">
              <button
                type="button"
                onClick={() => setBookingId(null)}
                className="px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Book Another
              </button>
              <Link
                to="/"
                className="px-5 py-2.5 rounded-xl bg-[#0072BC] text-white text-xs font-bold hover:bg-[#0B3C68]"
              >
                Back to Home
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid lg:grid-cols-12 gap-6 items-start">
            {/* LEFT 8 COLS: COMPACT 3-STEP FORM */}
            <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200/90 shadow-md p-5 sm:p-7 space-y-6">
              {/* Segmented Visit Type Tabs */}
              <div className="inline-flex p-1 rounded-2xl bg-slate-100 border border-slate-200/70 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setVisitType("opd")}
                  className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    visitType === "opd"
                      ? "bg-white text-[#0072BC] shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <Stethoscope className="w-3.5 h-3.5" />
                  <span>Doctor Consultation</span>
                </button>
                <button
                  type="button"
                  onClick={() => setVisitType("package")}
                  className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    visitType === "package"
                      ? "bg-white text-[#C82032] shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Health Checkup</span>
                </button>
              </div>

              {/* Step 1: Location & Department/Package */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">
                    Hospital Branch
                  </label>
                  <select
                    value={branchId}
                    onChange={(e) => setBranchId(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium focus:bg-white focus:outline-none focus:border-[#0072BC]"
                  >
                    {BRANCHES.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.city} — {b.area.split("(")[0].trim()}
                      </option>
                    ))}
                  </select>
                </div>

                {visitType === "opd" ? (
                  <div>
                    <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">
                      Department
                    </label>
                    <select
                      value={specialitySlug}
                      onChange={(e) => {
                        setSpecialitySlug(e.target.value);
                        setDoctorId("");
                      }}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium focus:bg-white focus:outline-none focus:border-[#0072BC]"
                    >
                      {SPECIALITIES.map((s) => (
                        <option key={s.slug} value={s.slug}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <div>
                    <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">
                      Health Package
                    </label>
                    <select
                      value={packageId}
                      onChange={(e) => setPackageId(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium focus:bg-white focus:outline-none focus:border-[#0072BC]"
                    >
                      {HEALTH_PACKAGES.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} ({p.price})
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {visitType === "opd" && (
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">
                      Preferred Specialist
                    </label>
                    <select
                      value={doctorId}
                      onChange={(e) => setDoctorId(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium focus:bg-white focus:outline-none focus:border-[#0072BC]"
                    >
                      <option value="">First Available Senior Specialist</option>
                      {DOCTORS.map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.name} — {d.specialityName.split("&")[0].trim()} ({d.fee})
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              {/* Step 2: Date & Time Slot */}
              <div className="grid sm:grid-cols-12 gap-4 pt-4 border-t border-slate-100">
                <div className="sm:col-span-4">
                  <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">
                    Date
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium focus:bg-white focus:outline-none focus:border-[#0072BC]"
                  />
                </div>

                <div className="sm:col-span-8">
                  <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">
                    Time Slot
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {TIME_SLOTS.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setSlot(t)}
                        className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all cursor-pointer inline-flex items-center justify-center gap-1 ${
                          slot === t
                            ? "bg-[#0072BC] border-[#0072BC] text-white shadow-xs"
                            : "bg-slate-50 border-slate-200 text-slate-700 hover:border-[#0072BC]"
                        }`}
                      >
                        <Clock className="w-3 h-3 shrink-0" />
                        <span>{t}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Step 3: Patient Details (2 Clean Fields + Optional Note Toggle) */}
              <div className="pt-4 border-t border-slate-100 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                    Patient Details
                  </span>
                  {!showNote && (
                    <button
                      type="button"
                      onClick={() => setShowNote(true)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#0072BC] hover:underline cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Note</span>
                    </button>
                  )}
                </div>

                <div className="grid sm:grid-cols-2 gap-3.5">
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      placeholder="Patient Full Name *"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:bg-white focus:outline-none focus:border-[#0072BC]"
                    />
                  </div>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Mobile Number *"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:bg-white focus:outline-none focus:border-[#0072BC]"
                    />
                  </div>
                </div>

                {showNote && (
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Brief symptoms or reason for visit (optional)..."
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:bg-white focus:outline-none focus:border-[#0072BC]"
                  />
                )}
              </div>
            </div>

            {/* RIGHT 4 COLS: LIVE SUMMARY CARD */}
            <div className="lg:col-span-4 bg-white rounded-3xl border border-slate-200/90 shadow-lg p-6 space-y-5 lg:sticky lg:top-28">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
                <h2 className="text-base font-extrabold text-[#0B3C68]">Booking Summary</h2>
                <span className="px-2.5 py-0.5 rounded-full bg-[#EFF7FC] text-[#0072BC] text-[11px] font-bold">
                  {visitType === "package" ? "Checkup" : "OPD"}
                </span>
              </div>

              {visitType === "opd" && selectedDoctor && (
                <div className="flex items-center gap-3 p-3 rounded-2xl bg-[#F8FAFC] border border-slate-100">
                  <div className="w-12 h-12 rounded-full overflow-hidden border border-slate-200 shrink-0 bg-slate-100">
                    <img
                      src={selectedDoctor.image}
                      alt={selectedDoctor.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-extrabold text-[#0B3C68] truncate">
                      {selectedDoctor.name}
                    </div>
                    <div className="text-xs text-[#0072BC] font-semibold truncate">
                      {selectedDoctor.specialityName.split("&")[0].trim()}
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-2.5 text-xs sm:text-sm">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-slate-500 inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#C82032]" /> Branch
                  </span>
                  <span className="font-bold text-slate-900 text-right">{selectedBranch.area}</span>
                </div>

                <div className="flex items-start justify-between gap-2">
                  <span className="text-slate-500 inline-flex items-center gap-1.5">
                    <Stethoscope className="w-3.5 h-3.5 text-[#0072BC]" /> Service
                  </span>
                  <span className="font-bold text-slate-900 text-right">
                    {visitType === "package"
                      ? selectedPackage?.name
                      : selectedDoctor
                      ? "Specialist OPD"
                      : selectedSpec?.name.split("&")[0].trim()}
                  </span>
                </div>

                <div className="flex items-start justify-between gap-2">
                  <span className="text-slate-500 inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-emerald-600" /> Schedule
                  </span>
                  <span className="font-bold text-slate-900 text-right">
                    {date} • {slot}
                  </span>
                </div>

                <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-slate-500 font-semibold">Payable at Hospital</span>
                  <span className="text-lg font-black text-[#C82032]">
                    {visitType === "package"
                      ? selectedPackage?.price
                      : selectedDoctor?.fee || "₹650"}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#C82032] to-[#A31827] hover:opacity-95 text-white font-bold text-sm shadow-lg inline-flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>Confirm Appointment</span>
              </button>

              <p className="text-[11px] text-center text-slate-400">
                No advance payment required. Pay directly at the hospital desk.
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
