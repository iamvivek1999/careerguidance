"use client";
import React from "react";
import { Career } from "./CareerCompareCard";
import Image from "next/image";

export default function CompareBar({
  careers,
}: {
  careers: Career[];
}) {
  if (careers.length === 0) return null;

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title mb-0">Career Comparison</h3>
      </div>
      <div className="card-body">
        <div className="table-responsive">
          <table className="table table-bordered">
            <thead className="table-light">
              <tr>
                <th style={{ width: "200px" }}>Attribute</th>
                {careers.map((career) => (
                  <th key={career.id}>
                    <div className="d-flex align-items-center gap-3">
                      <div className="position-relative" style={{ width: "48px", height: "48px" }}>
                        {career.image ? (
                          <Image 
                            src={career.image} 
                            alt={career.title} 
                            layout="fill"
                            objectFit="cover"
                            className="rounded"
                          />
                        ) : (
                          <div className="w-100 h-100 d-flex align-items-center justify-content-center bg-light rounded">
                            —
                          </div>
                        )}
                      </div>
                      <div>
                        <div className="fw-medium">{career.title}</div>
                        <div className="small text-muted">{career.category}</div>
                      </div>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {/* Salary */}
              <tr>
                <td className="fw-medium">Average Salary</td>
                {careers.map((career) => (
                  <td key={career.id}>
                    {career.salaryRange ?? "—"}
                  </td>
                ))}
              </tr>

              {/* Description */}
              <tr>
                <td className="fw-medium">What they do</td>
                {careers.map((career) => (
                  <td key={career.id} className="small">
                    {career.description ?? "No data"}
                  </td>
                ))}
              </tr>

              {/* Skills */}
              <tr>
                <td className="fw-medium">Key Skills</td>
                {careers.map((career) => (
                  <td key={career.id}>
                    {career.skills && career.skills.length > 0 ? (
                      <ul className="list-unstyled mb-0 small">
                        {career.skills.map((skill: string) => (
                          <li key={skill}>• {skill}</li>
                        ))}
                      </ul>
                    ) : (
                      <span className="text-muted">Not specified</span>
                    )}
                  </td>
                ))}
              </tr>

              {/* Education */}
              <tr>
                <td className="fw-medium">Typical Education</td>
                {careers.map((career) => (
                  <td key={career.id}>
                    {career.education && career.education.length > 0 ? (
                      <ul className="list-unstyled mb-0 small">
                        {career.education.map((edu: string) => (
                          <li key={edu}>• {edu}</li>
                        ))}
                      </ul>
                    ) : (
                      <span className="text-muted">Varies</span>
                    )}
                  </td>
                ))}
              </tr>

              {/* Notes */}
              <tr>
                <td className="fw-medium">Notes</td>
                {careers.map((career) => (
                  <td key={career.id} className="small">
                    {career.notes ?? career.description?.slice(0, 140) ?? "—"}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}