'use client'; // This is a Client Component

import { useState, useEffect } from 'react';
import useSWR from 'swr';
import Link from 'next/link';
import { getCourses } from '../../../lib/api'; // Import from lib/api.ts

export default function CoursesAcademicsPage() {
  const [activeTab, setActiveTab] = useState('school');

  const [savedCourses, setSavedCourses] = useState<string[]>([]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('savedCourses');
      if (saved) {
        setSavedCourses(JSON.parse(saved));
      }
    }
  }, []);

  const toggleCourseBookmark = (courseId: string) => {
    let updatedSavedCourses: string[];
    if (savedCourses.includes(courseId)) {
      updatedSavedCourses = savedCourses.filter(id => id !== courseId);
    } else {
      updatedSavedCourses = [...savedCourses, courseId];
      // Add XP for bookmarking
      if (typeof window !== 'undefined') {
        const currentXp = parseInt(localStorage.getItem('userXp') || '0');
        localStorage.setItem('userXp', String(currentXp + 5)); // Add 5 XP for bookmarking
      }
    }
    setSavedCourses(updatedSavedCourses);
    localStorage.setItem('savedCourses', JSON.stringify(updatedSavedCourses));
  };

  const { data: courses, error } = useSWR('all-courses', getCourses);

  if (error) return <div>Failed to load courses.</div>;
  if (!courses) return <div>Loading courses...</div>;

  return (
    <div className="reveal">
      <h1 className="text-center mb-4 fw-bold">Courses & Academics</h1>

      {/* Tabbed Navigation */}
      <ul className="nav nav-tabs mb-4" id="myTab" role="tablist">
        <li className="nav-item" role="presentation">
          <button className={`nav-link ${activeTab === 'school' ? 'active' : ''}`} onClick={() => setActiveTab('school')} type="button" role="tab">School</button>
        </li>
        <li className="nav-item" role="presentation">
          <button className={`nav-link ${activeTab === 'college' ? 'active' : ''}`} onClick={() => setActiveTab('college')} type="button" role="tab">College</button>
        </li>
        <li className="nav-item" role="presentation">
          <button className={`nav-link ${activeTab === 'vocational' ? 'active' : ''}`} onClick={() => setActiveTab('vocational')} type="button" role="tab">Vocational</button>
        </li>
        <li className="nav-item" role="presentation">
          <button className={`nav-link ${activeTab === 'online' ? 'active' : ''}`} onClick={() => setActiveTab('online')} type="button" role="tab">Online</button>
        </li>
      </ul>

      <div className="tab-content" id="myTabContent">
        {/* School Tab Content */}
        {activeTab === 'school' && (
          <div className="tab-pane fade show active" role="tabpanel">
            {/* School Subjects Guide */}
            <div className="my-5 reveal">
              <h2>School Subjects Guide</h2>
              <p>Understand which subjects can lead to your dream career.</p>
              <div className="accordion" id="subjectsAccordion">
                <div className="accordion-item">
                  <h2 className="accordion-header" id="headingOne">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="false" aria-controls="collapseOne">
                      Physics
                    </button>
                  </h2>
                  <div id="collapseOne" className="accordion-collapse collapse" aria-labelledby="headingOne" data-bs-parent="#subjectsAccordion">
                    <div className="accordion-body">
                      Leads to careers in Engineering, Astrophysics, Research, and more.
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h2 className="accordion-header" id="headingTwo">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                      Biology
                    </button>
                  </h2>
                  <div id="collapseTwo" className="accordion-collapse collapse" aria-labelledby="headingTwo" data-bs-parent="#subjectsAccordion">
                    <div className="accordion-body">
                      Opens doors to Medicine, Biotechnology, Environmental Science, etc.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* College Tab Content */}
        {activeTab === 'college' && (
          <div className="tab-pane fade show active" role="tabpanel">
            {/* College Degree Database */}
            <div className="my-5 reveal delay-1">
              <h2>College Degree Database</h2>
              <input type="text" className="form-control mb-3" placeholder="Search for degrees like B.Tech, MBBS..." />
              <ul className="list-group">
                <li className="list-group-item">Bachelor of Technology (B.Tech)</li>
                <li className="list-group-item">Bachelor of Medicine, Bachelor of Surgery (MBBS)</li>
                <li className="list-group-item">Bachelor of Commerce (B.Com)</li>
              </ul>
            </div>
            {/* Specializations & Majors */}
            <div className="my-5 reveal delay-1">
              <h2>Specializations & Majors</h2>
              <p>Explore various specializations within each degree.</p>
              {/* Placeholder */}
            </div>
            {/* Study Abroad Section */}
            <div className="my-5 reveal delay-1">
              <h2>Study Abroad</h2>
              <p>Find information on studying in different countries, universities, and programs.</p>
              <a href="#" className="btn btn-outline-success">Explore Study Abroad Options</a>
            </div>
          </div>
        )}

        {/* Vocational Tab Content */}
        {activeTab === 'vocational' && (
          <div className="tab-pane fade show active" role="tabpanel">
            <div className="my-5 reveal">
              <h2>Vocational Training</h2>
              <p>Hands-on training for specific trades and skills.</p>
              <div className="row">
                <div className="col-md-6">
                   <div className="card mb-4 hover-shadow">
                    <div className="card-body">
                      <h5 className="card-title">Electrician Training</h5>
                      <p className="card-text"><strong>Duration:</strong> 6 months</p>
                      <p className="card-text"><strong>Avg. Fee:</strong> $2,000</p>
                      <p className="card-text"><strong>Career Outcomes:</strong> Certified Electrician</p>
                      {/* Hover -> Quick apply button + syllabus preview pop-up */}
                      <div className="hover-details-placeholder mt-2 text-center p-2 border rounded" style={{ display: 'none' }}>
                        <button className="btn btn-sm btn-primary me-2">Quick Apply</button>
                        <button className="btn btn-sm btn-info">Syllabus Preview</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Online Tab Content */}
        {activeTab === 'online' && (
          <div className="tab-pane fade show active" role="tabpanel">
            {/* Online Certification Directory */}
            <div className="my-5 reveal">
              <h2>Online Certification Directory</h2>
              <div className="row">
                {courses.map((course: any) => (
                  <div key={course.id} className="col-md-4 mb-4">
                     <div className="card hover-shadow h-100">
                      <div className="card-body">
                        <h5 className="card-title">{course.title}</h5>
                        <p className="card-text"><strong>Instructor:</strong> {course.instructor}</p>
                        <p className="card-text"><strong>Duration:</strong> {course.duration}</p>
                        <p className="card-text">{course.description}</p>
                        <div className="d-flex justify-content-between align-items-center mt-3">
                          <Link href={`/courses-academics/${course.id}`} className="btn btn-primary">
                            View Details
                          </Link>
                          <button
                            className={`btn btn-sm ${savedCourses.includes(course.id) ? 'btn-warning' : 'btn-outline-warning'}`}
                            onClick={() => toggleCourseBookmark(course.id)}
                          >
                            {savedCourses.includes(course.id) ? 'Bookmarked' : 'Bookmark'}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* Course Reviews & Ratings */}
            <div className="my-5 reveal delay-1">
              <h2>Course Reviews & Ratings</h2>
              <p>See what other users say about courses and certifications.</p>
              {/* Placeholder */}
            </div>
          </div>
        )}
      </div>

      {/* Interactive Timeline */}
      <div className="my-5 p-4 border rounded reveal delay-2">
        <h2 className="text-center mb-4">Interactive Academic Timeline</h2>
        <p className="text-center">Choose a career to see the academic path from school to job.</p>
        <div className="text-center">
          <select className="form-select d-inline-block w-auto me-2">
            <option>Select Career</option>
            <option>Software Engineer</option>
            <option>Doctor</option>
          </select>
          <button className="btn btn-primary">Show Timeline</button>
        </div>
        <div className="mt-4 text-center text-muted">
          {/* Placeholder for timeline visualization */}
          [Timeline Visualization Placeholder]
        </div>
      </div>

    </div>
  );
}