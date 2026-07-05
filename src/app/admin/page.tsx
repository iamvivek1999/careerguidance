'use client'; // This is a Client Component

import { useState, useEffect } from 'react';

import useSWR from 'swr';
import { getCareers } from '../../../lib/api'; // Import from lib/api.ts

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('quiz-reports'); // Default active tab
  const [quizReports, setQuizReports] = useState<any[]>([]);
  const [loadingReports, setLoadingReports] = useState(false);

  const { data: careers, error: careersError, mutate } = useSWR('all-careers', getCareers);

  useEffect(() => {
    if (activeTab === 'quiz-reports') {
      fetchQuizReports();
    }
  }, [activeTab]);

  const fetchQuizReports = async () => {
    setLoadingReports(true);
    try {
      const response = await fetch('/api/quiz-results');
      if (response.ok) {
        const data = await response.json();
        setQuizReports(data);
      }
    } catch (error) {
      console.error('Error fetching quiz reports:', error);
    } finally {
      setLoadingReports(false);
    }
  };

  const [editingCareer, setEditingCareer] = useState<any>(null);
  const [newCareerTitle, setNewCareerTitle] = useState('');
  const [newCareerDescription, setNewCareerDescription] = useState('');
  const [newCareerSalary, setNewCareerSalary] = useState('');
  const [newCareerLocation, setNewCareerLocation] = useState('');
  const [newCareerDemand, setNewCareerDemand] = useState('');
  const [newCareerImageUrl, setNewCareerImageUrl] = useState('');

  const handleAddCareer = (e: React.FormEvent) => {
    e.preventDefault();
    const newCareer = {
      id: String(Date.now()), // Simple unique ID
      title: newCareerTitle,
      description: newCareerDescription,
      salary: newCareerSalary,
      location: newCareerLocation,
      demand: newCareerDemand,
      imageUrl: newCareerImageUrl || 'https://via.placeholder.com/600x400?text=New+Career',
    };
    const updatedCareers = careers ? [...careers, newCareer] : [newCareer];
    // In a real app, you'd send this to a backend API
    mutate(updatedCareers, false); // Optimistically update SWR cache
    alert('Career added (in-memory)!');
    setNewCareerTitle('');
    setNewCareerDescription('');
    setNewCareerSalary('');
    setNewCareerLocation('');
    setNewCareerDemand('');
    setNewCareerImageUrl('');
  };

  const handleEditCareer = (career: any) => {
    setEditingCareer(career);
    setNewCareerTitle(career.title);
    setNewCareerDescription(career.description);
    setNewCareerSalary(career.salary);
    setNewCareerLocation(career.location);
    setNewCareerDemand(career.demand);
    setNewCareerImageUrl(career.imageUrl);
  };

  const handleUpdateCareer = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedCareers = careers?.map((c: any) =>
      c.id === editingCareer.id
        ? {
            ...c,
            title: newCareerTitle,
            description: newCareerDescription,
            salary: newCareerSalary,
            location: newCareerLocation,
            demand: newCareerDemand,
            imageUrl: newCareerImageUrl,
          }
        : c
    );
    mutate(updatedCareers, false); // Optimistically update SWR cache
    alert('Career updated (in-memory)!');
    setEditingCareer(null);
    setNewCareerTitle('');
    setNewCareerDescription('');
    setNewCareerSalary('');
    setNewCareerLocation('');
    setNewCareerDemand('');
    setNewCareerImageUrl('');
  };

  const handleDeleteCareer = (careerId: string) => {
    if (confirm('Are you sure you want to delete this career?')) {
      const updatedCareers = careers?.filter((c: any) => c.id !== careerId);
      mutate(updatedCareers, false); // Optimistically update SWR cache
      alert('Career deleted (in-memory)!');
    }
  };

  if (careersError) return <div>Failed to load careers.</div>;
  if (!careers) return <div>Loading careers...</div>;

  const renderContent = () => {
    switch (activeTab) {
      case 'quiz-reports':
        return (
          <div>
            <h3>Quiz Reports</h3>
            <p>View all user quiz reports and assessments.</p>
            {loadingReports ? (
              <p>Loading reports...</p>
            ) : quizReports.length === 0 ? (
              <p className="text-muted">No quiz reports found.</p>
            ) : (
              <div className="table-responsive">
                <table className="table table-bordered">
                  <thead>
                    <tr>
                      <th>Username</th>
                      <th>RIASEC Type</th>
                      <th>Top Careers</th>
                      <th>Completed At</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {quizReports.map((report) => (
                      <tr key={report.id}>
                        <td>{report.username}</td>
                        <td>{report.riasecType}</td>
                        <td>
                          <ul className="list-unstyled mb-0">
                            {report.topCareers?.slice(0, 3).map((career: string, index: number) => (
                              <li key={index} className="small">{career}</li>
                            ))}
                          </ul>
                        </td>
                        <td>{new Date(report.completedAt).toLocaleDateString()}</td>
                        <td>
                          <button
                            className="btn btn-sm btn-info"
                            onClick={() => {
                              const reportWindow = window.open('', '_blank');
                              if (reportWindow) {
                                reportWindow.document.write(`
                                  <html>
                                    <head><title>Quiz Report - ${report.username}</title></head>
                                    <body>
                                      <h1>Quiz Report for ${report.username}</h1>
                                      <h2>RIASEC Type: ${report.riasecType}</h2>
                                      <h3>Top Careers:</h3>
                                      <ul>
                                        ${report.topCareers?.map((c: string) => `<li>${c}</li>`).join('')}
                                      </ul>
                                      <p><strong>Completed:</strong> ${new Date(report.completedAt).toLocaleString()}</p>
                                    </body>
                                  </html>
                                `);
                              }
                            }}
                          >
                            View Details
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        );
      case 'users':
        return (
          <div>
            <h3>Manage Users, Mentors, and Counsellors</h3>
            <p>List of users, with options to edit roles, approve mentors, etc.</p>
            <table className="table table-bordered">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>John Doe</td>
                  <td>User</td>
                  <td>Active</td>
                  <td><button className="btn btn-sm btn-info me-2">Edit</button><button className="btn btn-sm btn-danger">Delete</button></td>
                </tr>
                <tr>
                  <td>2</td>
                  <td>Jane Smith</td>
                  <td>Mentor</td>
                  <td>Pending Approval</td>
                  <td><button className="btn btn-sm btn-success me-2">Approve</button><button className="btn btn-sm btn-danger">Reject</button></td>
                </tr>
              </tbody>
            </table>
          </div>
        );
      case 'careers':
        return (
          <div>
            <h3>Manage Careers</h3>
            <form onSubmit={editingCareer ? handleUpdateCareer : handleAddCareer}>
              <div className="mb-3">
                <label htmlFor="careerTitle" className="form-label">Title</label>
                <input type="text" className="form-control" id="careerTitle" value={newCareerTitle} onChange={(e) => setNewCareerTitle(e.target.value)} required />
              </div>
              <div className="mb-3">
                <label htmlFor="careerDescription" className="form-label">Description</label>
                <textarea className="form-control" id="careerDescription" rows={3} value={newCareerDescription} onChange={(e) => setNewCareerDescription(e.target.value)} required></textarea>
              </div>
              <div className="mb-3">
                <label htmlFor="careerSalary" className="form-label">Salary</label>
                <input type="text" className="form-control" id="careerSalary" value={newCareerSalary} onChange={(e) => setNewCareerSalary(e.target.value)} placeholder="$X,XXX - $Y,YYY" />
              </div>
              <div className="mb-3">
                <label htmlFor="careerLocation" className="form-label">Location</label>
                <input type="text" className="form-control" id="careerLocation" value={newCareerLocation} onChange={(e) => setNewCareerLocation(e.target.value)} />
              </div>
              <div className="mb-3">
                <label htmlFor="careerDemand" className="form-label">Demand</label>
                <input type="text" className="form-control" id="careerDemand" value={newCareerDemand} onChange={(e) => setNewCareerDemand(e.target.value)} />
              </div>
              <div className="mb-3">
                <label htmlFor="careerImageUrl" className="form-label">Image URL</label>
                <input type="text" className="form-control" id="careerImageUrl" value={newCareerImageUrl} onChange={(e) => setNewCareerImageUrl(e.target.value)} />
              </div>
              <button type="submit" className="btn btn-primary">{editingCareer ? 'Update Career' : 'Add Career'}</button>
              {editingCareer && <button type="button" className="btn btn-secondary ms-2" onClick={() => setEditingCareer(null)}>Cancel Edit</button>}
            </form>

            <h4 className="mt-5">Existing Careers</h4>
            <table className="table table-bordered">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Description</th>
                  <th>Salary</th>
                  <th>Location</th>
                  <th>Demand</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {careers?.map((career: any) => (
                  <tr key={career.id}>
                    <td>{career.title}</td>
                    <td>{career.description}</td>
                    <td>{career.salary}</td>
                    <td>{career.location}</td>
                    <td>{career.demand}</td>
                    <td>
                      <button className="btn btn-sm btn-info me-2" onClick={() => handleEditCareer(career)}>Edit</button>
                      <button className="btn btn-sm btn-danger" onClick={() => handleDeleteCareer(career.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      case 'data': // Keep existing data tab for other types
        return (
          <div>
            <h3>Add/Update Other Data Types</h3>
            <p>Forms to add new courses, exams, scholarships, etc.</p>
            <form>
              <div className="mb-3">
                <label htmlFor="dataType" className="form-label">Data Type</label>
                <select className="form-select" id="dataType">
                  <option>Course</option>
                  <option>Exam</option>
                  <option>Scholarship</option>
                </select>
              </div>
              <div className="mb-3">
                <label htmlFor="dataName" className="form-label">Name</label>
                <input type="text" className="form-control" id="dataName" />
              </div>
              <button type="submit" className="btn btn-primary">Save Data</button>
            </form>
          </div>
        );
      case 'content':
        return (
          <div>
            <h3>Manage Blog/Resources</h3>
            <p>Interface to create, edit, and publish blog posts, articles, videos, etc.</p>
            <button className="btn btn-success">New Article</button>
            <button className="btn btn-success ms-2">New Video</button>
          </div>
        );
      case 'analytics':
        return (
          <div>
            <h3>Track Platform Analytics</h3>
            <p>Graphs and charts showing website visits, user engagement, popular content.</p>
            <p>[Placeholder for Analytics Dashboard]</p>
          </div>
        );
      case 'announcements':
        return (
          <div>
            <h3>Send Announcements/Notifications</h3>
            <p>Form to compose and send announcements to all users or specific groups.</p>
            <form>
              <div className="mb-3">
                <label htmlFor="announcementTitle" className="form-label">Title</label>
                <input type="text" className="form-control" id="announcementTitle" />
              </div>
              <div className="mb-3">
                <label htmlFor="announcementMessage" className="form-label">Message</label>
                <textarea className="form-control" id="announcementMessage" rows={3}></textarea>
              </div>
              <button type="submit" className="btn btn-primary">Send Announcement</button>
            </form>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="row">
      <div className="col-md-3">
        <div className="list-group">
          <button
            type="button"
            className={`list-group-item list-group-item-action ${activeTab === 'quiz-reports' ? 'active' : ''}`}
            onClick={() => setActiveTab('quiz-reports')}
          >
            Quiz Reports
          </button>
          <button
            type="button"
            className={`list-group-item list-group-item-action ${activeTab === 'users' ? 'active' : ''}`}
            onClick={() => setActiveTab('users')}
          >
            Users & Mentors
          </button>
          <button
            type="button"
            className={`list-group-item list-group-item-action ${activeTab === 'careers' ? 'active' : ''}`}
            onClick={() => setActiveTab('careers')}
          >
            Manage Careers
          </button>
          <button
            type="button"
            className={`list-group-item list-group-item-action ${activeTab === 'data' ? 'active' : ''}`}
            onClick={() => setActiveTab('data')}
          >
            Manage Other Data
          </button>
          <button
            type="button"
            className={`list-group-item list-group-item-action ${activeTab === 'content' ? 'active' : ''}`}
            onClick={() => setActiveTab('content')}
          >
            Manage Content
          </button>
          <button
            type="button"
            className={`list-group-item list-group-item-action ${activeTab === 'analytics' ? 'active' : ''}`}
            onClick={() => setActiveTab('analytics')}
          >
            Analytics
          </button>
          <button
            type="button"
            className={`list-group-item list-group-item-action ${activeTab === 'announcements' ? 'active' : ''}`}
            onClick={() => setActiveTab('announcements')}
          >
            Announcements
          </button>
        </div>
      </div>
      <div className="col-md-9">
        <h1 className="mb-4">Admin Panel</h1>
        {renderContent()}
      </div>
    </div>
  );
}