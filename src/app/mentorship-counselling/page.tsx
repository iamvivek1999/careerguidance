'use client';

import { useState } from 'react';
import useSWR from 'swr';
import { getMentors } from '../../../lib/api';
import Image from 'next/image';

export default function MentorshipCounsellingPage() {
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedMentor, setSelectedMentor] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [sessionMode, setSessionMode] = useState('');

  const { data: mentors, error } = useSWR('all-mentors', getMentors);

  if (error) return <div>Failed to load mentors.</div>;
  if (!mentors) return <div>Loading mentors...</div>;

  return ( // Add the opening div tag here
    <div>
      <h1 className="text-center mb-4">Mentorship & Counselling</h1>

      {/* Book a Session */}
      <div className="my-5">
        <h2>Book a Session</h2>
        <div className="card p-4">
          <form>
            <div className="mb-3">
              <label htmlFor="mentorSelect" className="form-label">Select Mentor</label>
              <select className="form-select" id="mentorSelect">
                <option selected>Choose...</option>
                <option value="1">Dr. Jane Doe (Career Counselor)</option>
                <option value="2">John Smith (Software Engineer)</option>
              </select>
            </div>
            {/* Real-time availability calendar with time-slot selection */}
            <div className="mb-3">
              <label htmlFor="calendarPlaceholder" className="form-label">Select Date & Time</label>
              <div id="calendarPlaceholder" className="border p-3 rounded text-center text-muted" style={{ minHeight: '150px' }}>
                [Placeholder for Real-time Availability Calendar]
                {/* Backend Note: This would integrate with FullCalendar and Google Calendar API for live mentor availability, requiring backend authentication and API calls to Google. */}
              </div>
            </div>
            <div className="mb-3">
              <label htmlFor="sessionMode" className="form-label">Mode</label>
              <select className="form-select" id="sessionMode">
                <option selected>Choose...</option>
                <option value="1">Zoom</option>
                <option value="2">Google Meet</option>
              </select>
            </div>
            <button type="button" className="btn btn-primary" onClick={() => setShowBookingModal(true)}>Book Now</button>
            {/* Backend Note: Payment integration (Stripe, Razorpay) for session booking would be handled here, requiring secure backend API calls to process payments. */}
          </form>
        </div>
      </div>

      {/* Mentor Profiles */}
      <div className="my-5">
        <h2>Our Mentors</h2>
        <div className="row">
          {mentors.map((mentor: any) => (
            <div key={mentor.id} className="col-md-4">
              <div className="card text-center mb-4 mentor-card">
                <div className="card-body">
                  <Image
                    src={mentor.imageUrl}
                    alt={mentor.name}
                    width={80}
                    height={80}
                    className="rounded-circle mx-auto mb-3"
                  />
                  <h5 className="card-title">{mentor.name}</h5>
                  <p className="card-text"><strong>Expertise:</strong> {mentor.expertise}</p>
                  <p className="card-text"><strong>Rating:</strong> {'★'.repeat(mentor.rating)} ({mentor.reviews} reviews)</p>
                  <p className="card-text">{mentor.bio}</p>
                  <button className="btn btn-outline-primary book-session-btn" onClick={() => {
                    setSelectedMentor(mentor.name);
                    setShowBookingModal(true);
                  }}>Book a Session</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Live Chat & Q&A */}
      <div className="my-5 text-center">
        <h2>Live Chat & Q&A</h2>
        <p>Connect with mentors and ask your questions in real-time.</p>
        <button className="btn btn-success btn-lg">Join Live Chat</button>
      </div>

      {/* Group Webinars */}
      <div className="my-5">
        <h2>Group Webinars</h2>
        <ul className="list-group">
          <li className="list-group-item">Career in AI - 2025-09-10, 10:00 AM (PST)</li>
          <li className="list-group-item">Navigating Job Interviews - 2025-09-25, 02:00 PM (EST)</li>
        </ul>
      </div>

      {/* Embedded video chat preview for intro */}
      <div className="my-5 text-center p-4 border rounded">
        <h2>Video Chat Preview</h2>
        <p>Get a quick introduction from your mentor before booking.</p>
        <div className="embed-responsive embed-responsive-16by9 mx-auto" style={{ maxWidth: '600px', height: '300px', backgroundColor: '#ccc', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          [Placeholder for Embedded Video Chat]
        </div>
      </div>

    {/* Booking Modal */}
      {showBookingModal && (
        <div className="modal fade show" style={{ display: 'block' }} tabIndex={-1} aria-labelledby="bookingModalLabel" aria-hidden="true">
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title" id="bookingModalLabel">Book Your Session</h5>
                <button type="button" className="btn-close" aria-label="Close" onClick={() => setShowBookingModal(false)}></button>
              </div>
              <div className="modal-body">
                <form onSubmit={(e) => {
                  e.preventDefault();
                  const bookingInfo = {
                    mentor: selectedMentor,
                    date: selectedDate,
                    time: selectedTime,
                    mode: sessionMode,
                    timestamp: new Date().toISOString(),
                  };
                  localStorage.setItem('mentorBooking', JSON.stringify(bookingInfo));
                  alert('Booking saved to localStorage!');
                  setShowBookingModal(false);
                }}>
                  <div className="mb-3">
                    <label htmlFor="modalMentorSelect" className="form-label">Select Mentor</label>
                    <select className="form-select" id="modalMentorSelect" value={selectedMentor} onChange={(e) => setSelectedMentor(e.target.value)} required>
                      <option value="">Choose...</option>
                      {mentors.map((mentor: any) => (
                        <option key={mentor.id} value={mentor.name}>{mentor.name} ({mentor.expertise})</option>
                      ))}
                    </select>
                  </div>
                  <div className="mb-3">
                    <label htmlFor="modalDate" className="form-label">Date</label>
                    <input type="date" className="form-control" id="modalDate" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} required />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="modalTime" className="form-label">Time</label>
                    <input type="time" className="form-control" id="modalTime" value={selectedTime} onChange={(e) => setSelectedTime(e.target.value)} required />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="modalSessionMode" className="form-label">Mode</label>
                    <select className="form-select" id="modalSessionMode" value={sessionMode} onChange={(e) => setSessionMode(e.target.value)} required>
                      <option value="">Choose...</option>
                      <option value="Zoom">Zoom</option>
                      <option value="Google Meet">Google Meet</option>
                    </select>
                  </div>
                  <button type="submit" className="btn btn-primary">Confirm Booking</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}