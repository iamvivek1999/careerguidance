'use client';

import useSWR from 'swr';
import { getScholarships } from '../../../lib/api'; // Import from lib/api.ts

export default function ScholarshipsFundingPage() {
  const { data: scholarships, error } = useSWR('all-scholarships', getScholarships);

  if (error) return <div>Failed to load scholarships.</div>;
  if (!scholarships) return <div>Loading scholarships...</div>;

  return (
    <div>
      <h1 className="text-center mb-4">Scholarships & Funding</h1>

      {/* Search & Filter */}
      <div className="my-5">
        <h2>Find Scholarships</h2>
        <div className="row">
          <div className="col-md-4">
            <input type="text" className="form-control mb-2" placeholder="Filter by country..." />
          </div>
          <div className="col-md-4">
            <input type="text" className="form-control mb-2" placeholder="Filter by education level..." />
          </div>
          <div className="col-md-4">
            <input type="text" className="form-control mb-2" placeholder="Filter by field of study..." />
          </div>
        </div>
      </div>

      {/* Scholarship Details */}
      <div className="my-5">
        <h2>Scholarship Opportunities</h2>
        {scholarships.map((scholarship: any) => (
          <div key={scholarship.id} className="card mb-3 scholarship-card">
            <div className="card-body">
              <h5 className="card-title">{scholarship.title}</h5>
              <p className="card-text"><strong>Provider:</strong> {scholarship.provider}</p>
              <p className="card-text"><strong>Amount:</strong> {scholarship.amount}</p>
              <p className="card-text"><strong>Deadline:</strong> {scholarship.deadline}</p>
              <p className="card-text">{scholarship.description}</p>
              <button className="btn btn-primary">Apply</button>
              <button className="btn btn-secondary ms-2">Bookmark</button>
              <button className="btn btn-warning ms-2">Remind Me</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}