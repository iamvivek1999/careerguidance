"use client";
import React, { useEffect, useMemo, useState } from "react";
import careersDataRaw from "../../../data/careers.json"; // Corrected path
import CareerCompareCard, { Career } from "../../../components/CareerCompareCard"; // Corrected path
import CompareBar from "../../../components/CompareBar"; // Corrected path

type Minimal = {
  id: string;
  title: string;
  image?: string;
};

export default function ComparePage() {
  // careersDataRaw may be typed as any; coerce to Career[]
  const careersData: Career[] = useMemo(() => (careersDataRaw as Career[]) || [], []);

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // initialize from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem("compareSelection");
      if (raw) setSelectedIds(JSON.parse(raw));
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("compareSelection", JSON.stringify(selectedIds));
  }, [selectedIds]);

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const has = prev.includes(id);
      if (has) return prev.filter((p) => p !== id);
      // enforce max 3
      if (prev.length >= 3) {
        // optionally show toast — for now do nothing
        return prev;
      }
      return [...prev, id];
    });
  };

  const clearSelection = () => setSelectedIds([]);

  const onCompare = () => {
    // scroll to compare table
    const el = document.getElementById("compare-table");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(careersData.map((c) => c.category ?? "Other")))],
    [careersData]
  );

  const filtered = useMemo(
    () =>
      careersData.filter((c) => {
        const matchesCategory = category === "All" || (c.category ?? "Other") === category;
        const matchesQuery =
          c.title.toLowerCase().includes(query.toLowerCase()) ||
          (c.description ?? "").toLowerCase().includes(query.toLowerCase());
        return matchesCategory && matchesQuery;
      }),
    [careersData, category, query]
  );

  const selected = useMemo(
    () => selectedIds.map((id) => careersData.find((c) => c.id === id)).filter(Boolean) as Career[],
    [selectedIds, careersData]
  );

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-12">
          <h1 className="display-4 fw-bold mb-3">Compare Careers</h1>
          <p className="lead text-muted mb-4">
            Select up to <strong>3 careers</strong> to compare attributes side-by-side.
          </p>

          <div className="row mb-4">
            <div className="col-md-6 mb-3">
              <input
                type="search"
                placeholder="Search careers or description..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="form-control"
                aria-label="Search careers"
              />
            </div>
            <div className="col-md-3 mb-3">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="form-select"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-md-3 mb-3">
              <button
                onClick={clearSelection}
                className="btn btn-outline-secondary w-100"
                disabled={selectedIds.length === 0}
              >
                Clear Selection
              </button>
            </div>
          </div>

          {selected.length > 0 && (
            <div className="alert alert-info mb-4">
              <div className="d-flex justify-content-between align-items-center">
                <span>
                  Selected: <strong>{selected.length}/3</strong> careers
                </span>
                <button
                  onClick={onCompare}
                  className="btn btn-primary btn-sm"
                  disabled={selected.length < 2}
                >
                  Compare Selected
                </button>
              </div>
            </div>
          )}

          <div className="row g-4">
            {filtered.map((career) => (
              <div key={career.id} className="col-md-6 col-lg-4">
                <CareerCompareCard
                  career={career}
                  selected={selectedIds.includes(career.id)}
                  onToggle={toggleSelect}
                  disabled={selectedIds.length >= 3 && !selectedIds.includes(career.id)}
                />
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-5">
              <p className="text-muted">No careers found matching your criteria.</p>
            </div>
          )}

          {selected.length >= 2 && (
            <div id="compare-table" className="mt-5">
              <CompareBar careers={selected} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}