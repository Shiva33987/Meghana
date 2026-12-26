import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Share2, ArrowUpRight, UserRound } from "lucide-react";

export function DoctorCard({ doctor, onViewProfile }) {
  const handleShare = () => {
    const shareText = `${doctor.name} — ${doctor.designation} at ${doctor.branchName}`;
    if (navigator.share) {
      navigator.share({ title: doctor.name, text: shareText, url: window.location.href }).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(shareText).catch(() => {});
    }
  };

  return (
    <div className="group bg-white rounded-2xl border border-slate-200/90 hover:border-[#0072BC]/70 shadow-sm hover:shadow-2xl hover:shadow-[#0072BC]/15 hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col justify-between">
      {/* Top Gradient Border Line (Expands on Hover) */}
      <div className="h-[3px] group-hover:h-1.5 w-full bg-gradient-to-r from-[#0072BC] via-[#1A8CD8] to-[#C82032] transition-all duration-300" />

      {/* Card Body: Horizontal Layout on Both Mobile & Desktop */}
      <div className="p-4 sm:p-6 flex items-center gap-3.5 sm:gap-5 transition-colors duration-300 group-hover:bg-gradient-to-br group-hover:from-white group-hover:to-[#F4FAFF]">
        {/* Left: Circular Doctor Portrait with Glowing Ring */}
        <div className="relative shrink-0">
          <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-full p-1 bg-gradient-to-br from-[#0072BC]/45 via-sky-200 to-[#C82032]/35 group-hover:from-[#0072BC] group-hover:via-[#1A8CD8] group-hover:to-[#C82032] shadow-[0_0_22px_rgba(0,114,188,0.22)] group-hover:shadow-[0_0_30px_rgba(0,114,188,0.45)] transition-all duration-300">
            <div className="w-full h-full rounded-full overflow-hidden border-2 border-white bg-slate-100 flex items-center justify-center">
              {doctor.image ? (
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
                />
              ) : (
                <span className="font-black text-2xl text-[#0072BC]">{doctor.initials}</span>
              )}
            </div>
          </div>
        </div>

        {/* Right: Doctor Info */}
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-extrabold text-base sm:text-lg text-slate-900 leading-snug group-hover:text-[#0072BC] transition-colors">
              {doctor.name}
            </h3>
            <button
              type="button"
              onClick={handleShare}
              title="Share doctor profile"
              aria-label={`Share ${doctor.name}`}
              className="p-1.5 rounded-lg text-slate-400 hover:text-[#0072BC] hover:bg-[#EFF7FC] transition-colors shrink-0 cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>

          {/* Designation / Role Pill */}
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-[#FDF2F3] border border-rose-200/70 text-[#C82032] text-[11px] sm:text-xs font-bold leading-snug">
              {doctor.designation}
            </span>
          </div>

          {/* Experience Pill */}
          <div>
            <span className="inline-block px-3 py-0.5 rounded-full bg-[#EFF7FC] border border-sky-200 text-[#0072BC] text-xs font-extrabold">
              {doctor.experience}
            </span>
          </div>

          {/* Branch Location */}
          <div className="flex items-center gap-1.5 text-xs text-slate-600 pt-0.5">
            <MapPin className="w-3.5 h-3.5 text-[#0072BC] shrink-0" />
            <span className="truncate font-medium">{doctor.branchName}</span>
          </div>
        </div>
      </div>

      {/* Split Bottom Action Bar: Book Appointment + View Profile */}
      <div className="grid grid-cols-2 border-t border-slate-200/90">
        <Link
          to={`/book-appointment?doctor=${doctor.id}`}
          className="group/book py-3 px-4 bg-[#C82032] hover:bg-[#A31827] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-all duration-200"
        >
          <span>Book Appointment</span>
          <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover/book:translate-x-0.5 group-hover/book:-translate-y-0.5" />
        </Link>

        <Link
          to={`/doctors/${doctor.id}`}
          className="py-3 px-4 bg-white hover:bg-[#0072BC] text-[#0072BC] hover:text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-all duration-200 cursor-pointer"
        >
          <UserRound className="w-4 h-4" />
          <span>View Profile</span>
        </Link>
      </div>
    </div>
  );
}
