import React, { useState } from "react";
import { Search, SlidersHorizontal, ChevronUp, ChevronDown } from "lucide-react";
import { DOCTORS, SPECIALITIES, BRANCHES } from "../data/hospitalData";
import { DoctorCard } from "../components/DoctorCard";
import { DoctorProfileModal } from "../components/DoctorProfileModal";

export default function DoctorsPage() {
  const [search, setSearch] = useState("");
  const [specSearch, setSpecSearch] = useState("");
  const [branchSearch, setBranchSearch] = useState("");
  const [selectedSpecs, setSelectedSpecs] = useState([]);
  const [selectedBranches, setSelectedBranches] = useState([]);
  const [specOpen, setSpecOpen] = useState(true);
  const [branchOpen, setBranchOpen] = useState(true);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  const toggleSpec = (slug) => {
    setSelectedSpecs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const toggleBranch = (id) => {
    setSelectedBranches((prev) =>
      prev.includes(id) ? prev.filter((b) => b !== id) : [...prev, id]
    );
  };

  const clearAll = () => {
    setSearch("");
    setSpecSearch("");
    setBranchSearch("");
    setSelectedSpecs([]);
    setSelectedBranches([]);
  };

  const filteredSpecs = SPECIALITIES.filter((s) =>
    s.name.toLowerCase().includes(specSearch.toLowerCase())
  );

  const filteredBranches = BRANCHES.filter(
    (b) =>
      b.name.toLowerCase().includes(branchSearch.toLowerCase()) ||
      b.city.toLowerCase().includes(branchSearch.toLowerCase()) ||
      b.area.toLowerCase().includes(branchSearch.toLowerCase())
  );

  const filteredDoctors = DOCTORS.filter((doc) => {
    const matchesSearch =
      doc.name.toLowerCase().includes(search.toLowerCase()) ||
      doc.specialityName.toLowerCase().includes(search.toLowerCase()) ||
      doc.designation.toLowerCase().includes(search.toLowerCase());
    const matchesSpec =
      selectedSpecs.length === 0 || selectedSpecs.includes(doc.specialitySlug);
    const matchesBranch =
      selectedBranches.length === 0 || selectedBranches.includes(doc.branchId);
    return matchesSearch && matchesSpec && matchesBranch;
  });

  return (
    <div className="bg-[#F8FAFC] min-h-screen py-10 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-7 items-start">
          {/* LEFT SIDEBAR: EXECUTIVE FILTER PANEL */}
          <aside className="lg:col-span-3 bg-white rounded-3xl border border-slate-200/90 shadow-md overflow-hidden lg:sticky lg:top-28">
            <div className="bg-gradient-to-r from-[#0B3C68] to-[#0072BC] px-5 py-4 text-white flex items-center justify-between">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
                className="flex items-center gap-2 font-extrabold text-sm lg:cursor-default cursor-pointer"
              >
                <SlidersHorizontal className="w-4 h-4 text-sky-200" />
                <span>Filter Specialists</span>
                {(selectedSpecs.length > 0 || selectedBranches.length > 0) && (
                  <span className="px-2 py-0.5 rounded-full bg-[#C82032] text-white text-[10px] font-bold">
                    {selectedSpecs.length + selectedBranches.length}
                  </span>
                )}
                <span className="lg:hidden text-xs font-medium text-sky-200">
                  {mobileFiltersOpen ? "▲" : "▼"}
                </span>
              </button>

              {(selectedSpecs.length > 0 || selectedBranches.length > 0 || search) && (
                <button
                  type="button"
                  onClick={clearAll}
                  className="px-2.5 py-1 rounded-full bg-white/15 hover:bg-white/25 text-[11px] font-bold text-white transition-colors cursor-pointer"
                >
                  Reset
                </button>
              )}
            </div>

            <div className={`${mobileFiltersOpen ? "block" : "hidden"} lg:block p-5 space-y-5`}>
              {/* Specialities Filter */}
              <div className="pb-5 border-b border-slate-100">
                <button
                  type="button"
                  onClick={() => setSpecOpen(!specOpen)}
                  className="w-full flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-[#0B3C68] cursor-pointer"
                >
                  <span>Departments</span>
                  {specOpen ? (
                    <ChevronUp className="w-4 h-4 text-slate-400" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400" />
                  )}
                </button>

                {specOpen && (
                  <div className="mt-3 space-y-2.5">
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={specSearch}
                        onChange={(e) => setSpecSearch(e.target.value)}
                        placeholder="Search department..."
                        className="w-full pl-8 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:bg-white focus:outline-none focus:border-[#0072BC] focus:ring-2 focus:ring-[#0072BC]/15 transition-all"
                      />
                    </div>

                    <div className="max-h-56 overflow-y-auto pr-1 space-y-1">
                      {filteredSpecs.map((spec) => {
                        const checked = selectedSpecs.includes(spec.slug);
                        const docCount = DOCTORS.filter((d) => d.specialitySlug === spec.slug).length;
                        return (
                          <label
                            key={spec.slug}
                            className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-xs cursor-pointer transition-all ${
                              checked
                                ? "bg-[#EFF7FC] text-[#0072BC] font-bold ring-1 ring-[#0072BC]/30"
                                : "text-slate-700 hover:bg-slate-50 font-medium"
                            }`}
                          >
                            <span className="flex items-center gap-2.5 min-w-0">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleSpec(spec.slug)}
                                className="w-3.5 h-3.5 rounded border-slate-300 text-[#0072BC] focus:ring-[#0072BC] cursor-pointer shrink-0"
                              />
                              <span className="truncate">{spec.name.split("&")[0].trim()}</span>
                            </span>
                            <span
                              className={`text-[10px] px-1.5 py-0.5 rounded-full shrink-0 ${
                                checked
                                  ? "bg-[#0072BC] text-white"
                                  : "bg-slate-100 text-slate-500"
                              }`}
                            >
                              {docCount}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* City / Branch Filter */}
              <div>
                <button
                  type="button"
                  onClick={() => setBranchOpen(!branchOpen)}
                  className="w-full flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-[#0B3C68] cursor-pointer"
                >
                  <span>Hospital Branches</span>
                  {branchOpen ? (
                    <ChevronUp className="w-4 h-4 text-slate-400" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400" />
                  )}
                </button>

                {branchOpen && (
                  <div className="mt-3 space-y-2.5">
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={branchSearch}
                        onChange={(e) => setBranchSearch(e.target.value)}
                        placeholder="Search city or branch..."
                        className="w-full pl-8 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:bg-white focus:outline-none focus:border-[#0072BC] focus:ring-2 focus:ring-[#0072BC]/15 transition-all"
                      />
                    </div>

                    <div className="max-h-52 overflow-y-auto pr-1 space-y-1">
                      <label
                        className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-xs cursor-pointer transition-all ${
                          selectedBranches.length === 0
                            ? "bg-[#FDF2F3] text-[#C82032] font-bold ring-1 ring-[#C82032]/25"
                            : "text-slate-700 hover:bg-slate-50 font-medium"
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <input
                            type="checkbox"
                            checked={selectedBranches.length === 0}
                            onChange={() => setSelectedBranches([])}
                            className="w-3.5 h-3.5 rounded border-slate-300 text-[#C82032] focus:ring-[#C82032] cursor-pointer"
                          />
                          <span>All Hospitals</span>
                        </span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-white/80 text-slate-600">
                          {DOCTORS.length}
                        </span>
                      </label>

                      {filteredBranches.map((branch) => {
                        const checked = selectedBranches.includes(branch.id);
                        return (
                          <label
                            key={branch.id}
                            className={`flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-xs cursor-pointer transition-all ${
                              checked
                                ? "bg-[#EFF7FC] text-[#0072BC] font-bold ring-1 ring-[#0072BC]/30"
                                : "text-slate-700 hover:bg-slate-50 font-medium"
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleBranch(branch.id)}
                              className="w-3.5 h-3.5 rounded border-slate-300 text-[#0072BC] focus:ring-[#0072BC] cursor-pointer shrink-0"
                            />
                            <span className="truncate">
                              {branch.city} — {branch.area.split("(")[0].trim()}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </aside>

          {/* RIGHT MAIN AREA: HEADER + 2-COLUMN DOCTOR CARDS */}
          <div className="lg:col-span-9 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B3C68]">
                Meet Our{" "}
                <span className="text-[#0072BC] italic">Experts</span>{" "}
                <span className="text-lg font-bold text-slate-500">
                  ({filteredDoctors.length})
                </span>
              </h1>

              {/* Pill Search Bar */}
              <div className="relative w-full sm:w-80">
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search for Doctors"
                  className="w-full pl-5 pr-12 py-3 rounded-full bg-white border border-slate-200 text-sm shadow-xs focus:outline-none focus:border-[#0072BC]"
                />
                <span className="w-9 h-9 rounded-full bg-[#0072BC] text-white flex items-center justify-center absolute right-1.5 top-1/2 -translate-y-1/2 pointer-events-none">
                  <Search className="w-4 h-4" />
                </span>
              </div>
            </div>

            {filteredDoctors.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 text-center border border-slate-200">
                <p className="text-slate-600 font-semibold">
                  No doctors matched your filter criteria.
                </p>
                <button
                  type="button"
                  onClick={clearAll}
                  className="mt-3 text-sm font-bold text-[#0072BC] hover:underline cursor-pointer"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredDoctors.map((doc) => (
                  <DoctorCard
                    key={doc.id}
                    doctor={doc}
                    onViewProfile={(d) => setSelectedDoctor(d)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <DoctorProfileModal
        doctor={selectedDoctor}
        onClose={() => setSelectedDoctor(null)}
      />
    </div>
  );
}
