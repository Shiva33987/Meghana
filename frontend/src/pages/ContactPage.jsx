import React, { useState } from "react";
import { Phone, Siren, Mail, MapPin, CheckCircle2, Send } from "lucide-react";
import { HOSPITAL_CONTACT } from "../data/hospitalData";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      <section className="bg-gradient-to-r from-[#0B3C68] to-[#0072BC] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-rose-300">
            24/7 Patient Support
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold mt-1.5">
            Contact &amp; Emergency Services
          </h1>
          <p className="text-sky-100 mt-2 max-w-2xl text-sm sm:text-base">
            Round-the-clock emergency response, ambulance dispatch, second opinions, and patient
            care enquiries.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-2xl bg-[#FDF2F3] border border-rose-200 p-6">
            <div className="flex items-center gap-2 text-[#C82032] font-extrabold text-sm uppercase">
              <Siren className="w-5 h-5" />
              <span>24/7 Emergency &amp; Trauma</span>
            </div>
            <a
              href={`tel:${HOSPITAL_CONTACT.emergency.replace(/\s+/g, "")}`}
              className="block text-3xl font-black text-[#C82032] mt-2"
            >
              {HOSPITAL_CONTACT.emergency}
            </a>
            <p className="text-xs text-slate-600 mt-1">
              ACLS Ambulance Dispatch: <strong>{HOSPITAL_CONTACT.ambulance}</strong>
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4">
            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-[#0072BC] shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold uppercase text-slate-400">Appointment Helpline</div>
                <div className="font-extrabold text-slate-900">{HOSPITAL_CONTACT.helpline}</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-[#0072BC] shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold uppercase text-slate-400">Email</div>
                <div className="font-extrabold text-slate-900">{HOSPITAL_CONTACT.email}</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#C82032] shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold uppercase text-slate-400">Hospital Address</div>
                <div className="text-sm font-semibold text-slate-700">
                  {HOSPITAL_CONTACT.corporateAddress}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-7 sm:p-9 shadow-xs">
          {submitted ? (
            <div className="py-10 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h2 className="text-2xl font-extrabold text-[#0B3C68]">Message Received</h2>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Thank you, <strong>{name}</strong>. Our Meghana Hospital care coordinator will reach
                out to you at <strong>{phone}</strong> shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName("");
                  setPhone("");
                  setMessage("");
                }}
                className="mt-4 px-5 py-2.5 rounded-xl bg-[#0072BC] text-white text-xs font-bold cursor-pointer"
              >
                Send Another Enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <h2 className="text-2xl font-extrabold text-[#0B3C68]">
                Send an Enquiry or Request a Call Back
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#0072BC]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#0072BC]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">
                  How can we help you?
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your query, second opinion request, or preferred department..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#0072BC]"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-3.5 rounded-xl bg-[#C82032] hover:bg-[#A31827] text-white font-bold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Submit Enquiry</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

