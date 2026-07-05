'use client';

import useSWR from 'swr';
import Link from 'next/link';
import { getExams } from '../../../lib/api'; // Import from lib/api.ts

export default function ExamsEntranceTestsPage() {
  const { data: exams, error } = useSWR('all-exams', getExams);

  if (error) return <div>Failed to load exams.</div>;
  if (!exams) return <div>Loading exams...</div>;

  return (
    <div className="reveal">
      <h1 className="text-center mb-4 fw-bold">Exams & Entrance Tests</h1>

      {/* Exam List & Filters */}
      <div className="my-5 reveal">
        <h2>Find Exams</h2>
        <div className="row mb-3">
          <div className="col-md-3">
            <input type="text" className="form-control mb-2" placeholder="Filter by country..." />
          </div>
          <div className="col-md-3">
            <input type="text" className="form-control mb-2" placeholder="Filter by field..." />
          </div>
          <div className="col-md-3">
            <input type="text" className="form-control mb-2" placeholder="Filter by eligibility..." />
          </div>
          <div className="col-md-3">
            <select className="form-select mb-2">
              <option selected>Filter by exam type</option>
              <option>Competitive</option>
              <option>International</option>
              <option>Entrance</option>
            </select>
          </div>
        </div>
      </div>

      {/* Exam Details */}
      <div className="my-5 reveal delay-1">
        <h2>Exam Details</h2>
        <div className="accordion" id="examsAccordion">
          <div className="accordion-item">
            <h2 className="accordion-header" id="headingJee">
              <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseJee" aria-expanded="false" aria-controls="collapseJee">
                JEE Main
              </button>
            </h2>
            <div id="collapseJee" className="accordion-collapse collapse" aria-labelledby="headingJee" data-bs-parent="#examsAccordion">
              <div className="accordion-body">
                <p><strong>Pattern:</strong> Multiple Choice Questions</p>
                <p><strong>Syllabus:</strong> Physics, Chemistry, Mathematics</p>
                <p><strong>Preparation Tips:</strong> Focus on problem-solving skills.</p>
                <a href="#">Past Papers</a> | <a href="#">Register Now</a>
                <p className="mt-3"><strong>Deadline:</strong> 2025-10-15</p>
                {/* Animated countdown timer for each exam */}
                <div className="alert alert-warning text-center" role="alert">
                  Countdown: <strong>XX Days XX Hours XX Mins XX Secs</strong>
                </div>
                {/* "Add to My Calendar" button */}
                <button className="btn btn-sm btn-outline-secondary mt-2">Add to My Calendar</button>
                {/* Integration with FullCalendar.js + Google Calendar API for adding events */}
              </div>
            </div>
          </div>
          <div className="accordion-item">
            <h2 className="accordion-header" id="headingCat">
              <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseCat" aria-expanded="false" aria-controls="collapseCat">
                CAT
              </button>
            </h2>
            <div id="collapseCat" className="accordion-collapse collapse" aria-labelledby="headingCat" data-bs-parent="#examsAccordion">
              <div className="accordion-body">
                <p><strong>Pattern:</strong> Verbal Ability, Quantitative Aptitude, Logical Reasoning</p>
                <p><strong>Syllabus:</strong> Comprehensive</p>
                <p><strong>Preparation Tips:</strong> Time management is key.</p>
                <a href="#">Past Papers</a> | <a href="#">Register Now</a>
                <p className="mt-3"><strong>Deadline:</strong> 2025-09-20</p>
                {/* Animated countdown timer for each exam */}
                <div className="alert alert-warning text-center" role="alert">
                  Countdown: <strong>XX Days XX Hours XX Mins XX Secs</strong>
                </div>
                {/* "Add to My Calendar" button */}
                <button className="btn btn-sm btn-outline-secondary mt-2">Add to My Calendar</button>
                {/* Integration with FullCalendar.js + Google Calendar API for adding events */}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quiz-style "Do you qualify?" widget */}
      <div className="my-5 p-4 border rounded text-center reveal delay-2">
        <h2>Do you qualify?</h2>
        <p className="lead">Take a quick quiz to check your eligibility for various exams.</p>
        <button className="btn btn-success btn-lg">Start Qualification Quiz</button>
      </div>
    </div>
  );
}