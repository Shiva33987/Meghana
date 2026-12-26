import React from "react";
import { Link } from "react-router-dom";
import { Mail, MapPin, ShieldCheck, Siren, ArrowRight } from "lucide-react";
import { MeghanaLogo } from "./MeghanaLogo";
import { HOSPITAL_CONTACT } from "../data/hospitalData";

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#0B3C68] to-[#082C4D] text-slate-200 border-t-4 border-[#C82032]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-3.5">
            <div className="inline-block bg-white px-3.5 py-2 rounded-2xl shadow-sm">
              <MeghanaLogo compact />
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-sm">
              Meghana Hospital (Meghana&apos;s Rainbow Hospital), Wanaparthy — 24/7 multi-specialty,
              emergency, maternal, and critical care.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold text-sky-200">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Open 24 Hours • 5.0★ Rated</span>
            </div>
          </div>

          {/* Compact 2-Column Quick Links */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-sky-200 mb-3.5">
              Quick Links
            </h3>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs sm:text-sm">
              {[
                { label: "Home", to: "/" },
                { label: "About Us", to: "/about" },
                { label: "Specialities", to: "/specialities" },
                { label: "Find a Doctor", to: "/doctors" },
                { label: "Branches", to: "/branches" },
                { label: "Health Packages", to: "/health-packages" },
                { label: "Book Appointment", to: "/book-appointment" },
                { label: "Contact Us", to: "/contact" },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
                >
                  <ArrowRight className="w-3 h-3 text-[#C82032] shrink-0" />
                  <span>{link.label}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Compact 24/7 Emergency & Location Card */}
          <div className="lg:col-span-4">
            <div className="p-4 sm:p-5 rounded-2xl bg-white/10 border border-white/15 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-rose-300 text-xs font-extrabold uppercase">
                  <Siren className="w-4 h-4" />
                  <span>24/7 Helpline &amp; Emergency</span>
                </span>
                <a
                  href={`tel:${HOSPITAL_CONTACT.emergency.replace(/\s+/g, "")}`}
                  className="text-base sm:text-lg font-black text-white hover:text-rose-200"
                >
                  {HOSPITAL_CONTACT.emergency}
                </a>
              </div>

              <div className="pt-2 border-t border-white/10 space-y-1.5 text-xs text-slate-300">
                <div className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-sky-300 shrink-0 mt-0.5" />
                  <span>{HOSPITAL_CONTACT.corporateAddress}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-sky-300 shrink-0" />
                  <a href={`mailto:${HOSPITAL_CONTACT.email}`} className="hover:text-white">
                    {HOSPITAL_CONTACT.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="mt-8 pt-5 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Meghana Hospital. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link to="/book-appointment" className="hover:text-white">
              Book Appointment
            </Link>
            <Link to="/doctors" className="hover:text-white">
              Doctors
            </Link>
            <Link to="/contact" className="hover:text-white">
              Emergency
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
