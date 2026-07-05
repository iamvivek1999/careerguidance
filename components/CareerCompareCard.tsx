"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";

export type Career = {
  id: string;
  title: string;
  category?: string;
  description?: string;
  salaryRange?: string;
  image?: string;
  skills?: string[]; // optional
  education?: string[]; // optional
  [k: string]: any;
};

export default function CareerCompareCard({
  career,
  selected,
  onToggle,
  disabled,
}: {
  career: Career;
  selected: boolean;
  onToggle: (id: string) => void;
  disabled?: boolean;
}) {
  const [isSelected, setIsSelected] = useState(selected);

  useEffect(() => setIsSelected(selected), [selected]);

  const handleChange = () => {
    onToggle(career.id);
  };

  return (
    <div
      className={`card h-100 ${isSelected ? "border-primary border-2" : ""}`}
      aria-labelledby={`career-${career.id}`}
    >
      <div className="position-relative" style={{ height: "160px" }}>
        {career.image ? (
          <Image
            src={career.image}
            alt={career.title}
            layout="fill"
            objectFit="cover"
          />
        ) : (
          <div className="w-100 h-100 d-flex align-items-center justify-content-center text-muted bg-light">
            No image
          </div>
        )}
      </div>

      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start">
          <h5 id={`career-${career.id}`} className="card-title mb-1">
            {career.title}
          </h5>

          <div className="form-check ms-3">
            <input
              type="checkbox"
              className="form-check-input"
              checked={isSelected}
              onChange={handleChange}
              disabled={disabled && !isSelected}
              aria-label={`Select ${career.title} for comparison`}
            />
          </div>
        </div>

        <p className="text-muted small mb-2">
          {career.category ?? "—"}
        </p>

        <p className="card-text flex-grow-1">
          {career.description?.slice(0, 140) ?? "No description available."}
          {career.description && career.description.length > 140 ? "…" : ""}
        </p>

        <div className="d-flex justify-content-between align-items-center mt-3">
          <span className="text-primary fw-medium">
            {career.salaryRange ?? "—"}
          </span>
          <button
            onClick={() => {
              const el = document.getElementById("compare-table");
              if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            className="btn btn-link btn-sm p-0 text-decoration-none"
          >
            View details
          </button>
        </div>
      </div>
    </div>
  );
}