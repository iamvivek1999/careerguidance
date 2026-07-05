'use client';

import { useState, useEffect } from 'react';
import useSWR from 'swr';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { getCareers, searchData } from '../../../lib/api'; // Import from lib/api.ts
import useAuthCheck from '../../hooks/useAuthCheck';

export default function DiscoverCareersPage() {
  useAuthCheck();
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');

  const [educationLevel, setEducationLevel] = useState('Any');
  const [interestArea, setInterestArea] = useState('Any');
  const [salaryRange, setSalaryRange] = useState(0); // Assuming min salary is 0
  const [location, setLocation] = useState('');
  const [skillType, setSkillType] = useState('Any');
  const [category, setCategory] = useState('All'); // New category filter

  // Mock categories for demonstration. In a real app, these would come from data.
  const mockCategories = ['All', 'Technology', 'Healthcare', 'Business', 'Creative Arts'];

  const [savedCareers, setSavedCareers] = useState<string[]>([]);
  const [comparisonCareers, setComparisonCareers] = useState<any[]>([]);
  const [draggedCareer, setDraggedCareer] = useState<any>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('savedCareers');
      if (saved) {
        setSavedCareers(JSON.parse(saved));
      }
    }
  }, []);

  const toggleBookmark = (careerId: string) => {
    let updatedSavedCareers: string[];
    if (savedCareers.includes(careerId)) {
      updatedSavedCareers = savedCareers.filter(id => id !== careerId);
    } else {
      updatedSavedCareers = [...savedCareers, careerId];
      // Add XP for bookmarking
      if (typeof window !== 'undefined') {
        const currentXp = parseInt(localStorage.getItem('userXp') || '0');
        localStorage.setItem('userXp', String(currentXp + 5)); // Add 5 XP for bookmarking
      }
    }
    setSavedCareers(updatedSavedCareers);
    localStorage.setItem('savedCareers', JSON.stringify(updatedSavedCareers));
  };

  // Debounce the search term
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 500); // 500ms debounce time

    return () => {
      clearTimeout(handler);
    };
  }, [searchTerm]);

  // Fetch from /api/search if there's a search term, otherwise fetch all careers
  const { data, error } = useSWR(
    debouncedSearchTerm ? `search-${debouncedSearchTerm}` : 'all-careers', // Unique key for SWR
    () => debouncedSearchTerm ? searchData(debouncedSearchTerm) : getCareers()
  );

  const careers = data ? data.filter((item: any) => {
    const matchesSearch = (item.title.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(debouncedSearchTerm.toLowerCase()));

    // Salary filtering (assuming salary is in format "$X,XXX - $Y,YYY")
    const salaryMin = item.salary ? parseInt(item.salary.split('-')[0].replace(/[^0-9]/g, '')) || 0 : 0;
    const matchesSalary = salaryMin >= salaryRange;

    // For other filters, we'll assume fields exist in careers.json or use basic string matching
    // In a real app, these would be more robust checks against specific fields
    const matchesEducation = educationLevel === 'Any' || item.educationLevel === educationLevel;
    const matchesInterest = interestArea === 'Any' || item.interestArea === interestArea;
    const matchesLocation = location === '' || (item.location && item.location.toLowerCase().includes(location.toLowerCase()));
    const matchesSkill = skillType === 'Any' || item.skillType === skillType;
    const matchesCategory = category === 'All' || (item.category && item.category === category); // New category filter

    return matchesSearch && matchesSalary && matchesEducation && matchesInterest && matchesLocation && matchesSkill && matchesCategory;
  }) : [];

  if (error) return <div>Failed to load careers.</div>;
  if (!data) return <div>Loading careers...</div>;

  return (
    <div className="row">
      {/* Filters Sidebar */}
      <div className="col-md-3">
        <h4>Filters</h4>
        <div className="accordion" id="filtersAccordion">
          {/* Education Level Filter */}
          <div className="accordion-item">
            <h2 className="accordion-header" id="headingEducation">
              <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseEducation" aria-expanded="true" aria-controls="collapseEducation">
                Education Level
              </button>
            </h2>
            <div id="collapseEducation" className="accordion-collapse collapse show" aria-labelledby="headingEducation" data-bs-parent="#filtersAccordion">
              <div className="accordion-body">
                <select className="form-select" id="educationLevel" value={educationLevel} onChange={(e) => setEducationLevel(e.target.value)}>
                  <option value="Any">Any</option>
                  <option value="High School">High School</option>
                  <option value="Bachelor's Degree">Bachelor&apos;s Degree</option>
                  <option value="Master's Degree">Master&apos;s Degree</option>
                  <option value="PhD">PhD</option>
                </select>
              </div>
            </div>
          </div>

          {/* Interest Area Filter */}
          <div className="accordion-item">
            <h2 className="accordion-header" id="headingInterest">
              <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseInterest" aria-expanded="false" aria-controls="collapseInterest">
                Interest Area
              </button>
            </h2>
            <div id="collapseInterest" className="accordion-collapse collapse" aria-labelledby="headingInterest" data-bs-parent="#filtersAccordion">
              <div className="accordion-body">
                <select className="form-select" id="interestArea" value={interestArea} onChange={(e) => setInterestArea(e.target.value)}>
                  <option value="Any">Any</option>
                  <option value="Technology">Technology</option>
                  <option value="Healthcare">Healthcare</option>
                  <option value="Business">Business</option>
                  <option value="Creative Arts">Creative Arts</option>
                </select>
              </div>
            </div>
          </div>

          {/* Salary Range Filter */}
          <div className="accordion-item">
            <h2 className="accordion-header" id="headingSalary">
              <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseSalary" aria-expanded="false" aria-controls="collapseSalary">
                Salary Range
              </button>
            </h2>
            <div id="collapseSalary" className="accordion-collapse collapse" aria-labelledby="headingSalary" data-bs-parent="#filtersAccordion">
              <div className="accordion-body">
                <input type="range" className="form-range" min="0" max="200000" step="10000" id="salaryRange" value={salaryRange} onChange={(e) => setSalaryRange(parseInt(e.target.value))} />
              </div>
            </div>
          </div>

          {/* Location Filter */}
          <div className="accordion-item">
            <h2 className="accordion-header" id="headingLocation">
              <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseLocation" aria-expanded="false" aria-controls="collapseLocation">
                Location
              </button>
            </h2>
            <div id="collapseLocation" className="accordion-collapse collapse" aria-labelledby="headingLocation" data-bs-parent="#filtersAccordion">
              <div className="accordion-body">
                <input type="text" className="form-control" id="location" placeholder="e.g., New York, Remote" value={location} onChange={(e) => setLocation(e.target.value)} />
              </div>
            </div>
          </div>

          {/* Skill Type Filter */}
          <div className="accordion-item">
            <h2 className="accordion-header" id="headingSkill">
              <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseSkill" aria-expanded="false" aria-controls="collapseSkill">
                Skill Type
              </button>
            </h2>
            <div id="collapseSkill" className="accordion-collapse collapse" aria-labelledby="headingSkill" data-bs-parent="#filtersAccordion">
              <div className="accordion-body">
                <select className="form-select" id="skillType" value={skillType} onChange={(e) => setSkillType(e.target.value)}>
                  <option value="Any">Any</option>
                  <option value="Technical">Technical</option>
                  <option value="Creative">Creative</option>
                  <option value="Management">Management</option>
                </select>
              </div>
            </div>
          </div>
          {/* Category Filter */}
          <div className="accordion-item">
            <h2 className="accordion-header" id="headingCategory">
              <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseCategory" aria-expanded="false" aria-controls="collapseCategory">
                Category
              </button>
            </h2>
            <div id="collapseCategory" className="accordion-collapse collapse" aria-labelledby="headingCategory" data-bs-parent="#filtersAccordion">
              <div className="accordion-body">
                <select className="form-select" id="categoryFilter" value={category} onChange={(e) => setCategory(e.target.value)}>
                  {mockCategories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
                {/* Backend Note: Categories would typically be fetched dynamically from a backend or derived from career data. */}
              </div>
            </div>
          </div>
        </div>
        <button type="submit" className="btn btn-primary mt-3">Apply Filters</button>

        {/* AI Recommender Placeholder */}
        <div className="card bg-light mt-4 text-center">
            <div className="card-body">
                <h5 className="card-title">AI Career Recommender</h5>
                <p className="card-text">Get personalized career suggestions based on your unique profile.</p>
                <button className="btn btn-success">Get Recommendations</button>
                {/* Backend Note: This button would trigger an API call to /api/recommendations */}
            </div>
        </div>
      </div>

      {/* Career Listings */}
      <div className="col-md-9">
        <h2 className="mb-4">Discover Careers</h2>
        <div className="mb-4">
          <input
            type="text"
            className="form-control"
            placeholder="Search careers..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="row">
          {careers.length === 0 && <p className="text-center">No careers found.</p>}
          {careers.map((career: any) => (
            <div key={career.id} className="col-md-6 mb-4">
              <motion.div
                className="card career-card"
                draggable
                onDragStart={() => setDraggedCareer(career)}
                whileHover={{ scale: 1.05, boxShadow: "0px 10px 20px rgba(0, 0, 0, 0.2)" }}
                transition={{ type: "spring", stiffness: 300 }}
                style={{ cursor: 'grab' }}
              >
                <div className="card-body">
                  <h5 className="card-title">{career.title}</h5>
                  <p className="card-text">{career.description}</p>
                  <div className="d-flex justify-content-between align-items-center mt-3">
                    <Link href={`/discover-careers/${career.id}`} className="btn btn-outline-primary">
                      View Details
                    </Link>
                    <button
                      className={`btn btn-sm ${savedCareers.includes(career.id) ? 'btn-warning' : 'btn-outline-warning'}`}
                      onClick={() => toggleBookmark(career.id)}
                    >
                      {savedCareers.includes(career.id) ? 'Bookmarked' : 'Bookmark'}
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Comparison Box with Drag and Drop */}
        <div className="my-5 p-4 border rounded">
          <h3 className="mb-3">Career Comparison Box</h3>
          <p className="text-muted mb-3">Drag and drop 2-3 careers here to compare them side-by-side.</p>
          <div
            className="p-5 border-2 border-dashed bg-light rounded"
            style={{ minHeight: '200px' }}
            onDragOver={(e) => {
              e.preventDefault();
              e.currentTarget.style.backgroundColor = '#e9ecef';
            }}
            onDragLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#f8f9fa';
            }}
            onDrop={(e) => {
              e.preventDefault();
              e.currentTarget.style.backgroundColor = '#f8f9fa';
              if (draggedCareer && comparisonCareers.length < 3) {
                const exists = comparisonCareers.find(c => c.id === draggedCareer.id);
                if (!exists) {
                  setComparisonCareers([...comparisonCareers, draggedCareer]);
                }
              }
              setDraggedCareer(null);
            }}
          >
            {comparisonCareers.length === 0 ? (
              <p className="text-muted text-center">Drop careers here</p>
            ) : (
              <div className="row">
                {comparisonCareers.map((career) => (
                  <div key={career.id} className="col-md-4 mb-3">
                    <div className="card">
                      <div className="card-body">
                        <div className="d-flex justify-content-between align-items-start mb-2">
                          <h6 className="card-title mb-0">{career.title}</h6>
                          <button
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => setComparisonCareers(comparisonCareers.filter(c => c.id !== career.id))}
                          >
                            ×
                          </button>
                        </div>
                        <p className="card-text small">{career.description?.slice(0, 100)}...</p>
                        {career.salary && (
                          <p className="small mb-1"><strong>Salary:</strong> {career.salary}</p>
                        )}
                        {career.location && (
                          <p className="small mb-1"><strong>Location:</strong> {career.location}</p>
                        )}
                        {career.demand && (
                          <p className="small mb-0"><strong>Demand:</strong> {career.demand}</p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          {comparisonCareers.length > 0 && (
            <div className="mt-3">
              <button
                className="btn btn-success me-2"
                onClick={() => {
                  // Show detailed comparison
                  const comparison = comparisonCareers.map(c => ({
                    title: c.title,
                    salary: c.salary || 'N/A',
                    location: c.location || 'N/A',
                    demand: c.demand || 'N/A',
                    description: c.description || 'N/A',
                  }));
                  alert('Detailed Comparison:\n\n' + JSON.stringify(comparison, null, 2));
                }}
              >
                Compare Selected ({comparisonCareers.length})
              </button>
              <button
                className="btn btn-outline-secondary"
                onClick={() => setComparisonCareers([])}
              >
                Clear All
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}