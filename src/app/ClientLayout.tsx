'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import AIChatPopup from '../components/AIChatPopup';
import { MessageCircle } from 'lucide-react';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  // Backend Note: Authentication (e.g., NextAuth.js) would be integrated here for user login (Google/LinkedIn/email).
  // User preferences (dark mode, language, saved filters) would also be managed and potentially stored in a database via API.
  // Role-based access for dashboards (Student, Mentor, Admin) would be determined by user roles from authentication.
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const savedMode = localStorage.getItem('darkMode');
      return savedMode === 'true';
    }
    return false;
  });
  const [showNotificationsModal, setShowNotificationsModal] = useState(false);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [showAIChat, setShowAIChat] = useState(false);

  const [user, setUser] = useState<any>(null);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    // Initialize user from localStorage on mount
    if (typeof window !== 'undefined') {
      const savedUser = localStorage.getItem('user');
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
      const savedNotifications = localStorage.getItem('notifications');
      if (savedNotifications) {
        setNotifications(JSON.parse(savedNotifications));
        setUnreadCount(JSON.parse(savedNotifications).filter((n: any) => !n.read).length);
      }
    }
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const newNotification = {
        id: Date.now(),
        message: `New update available! (${new Date().toLocaleTimeString()})`,
        read: false,
      };
      setNotifications(prev => {
        const updated = [newNotification, ...prev];
        localStorage.setItem('notifications', JSON.stringify(updated));
        return updated;
      });
      setUnreadCount(prev => prev + 1);
    }, 60000); // Add a new notification every minute

    return () => clearInterval(interval);
  }, []);

  const handleLogin = () => {
    const mockUser = { name: 'Test User', email: 'test@example.com', role: 'student' };
    localStorage.setItem('user', JSON.stringify(mockUser));
    setUser(mockUser);
    alert('Logged in as Test User!');
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    alert('Logged out!');
  };

  const markNotificationsAsRead = () => {
    const updatedNotifications = notifications.map(n => ({ ...n, read: true }));
    setNotifications(updatedNotifications);
    localStorage.setItem('notifications', JSON.stringify(updatedNotifications));
    setUnreadCount(0);
  };

  useEffect(() => {
    document.documentElement.classList.toggle('dark-mode', darkMode);
    localStorage.setItem('darkMode', String(darkMode));
  }, [darkMode]);

  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const loggedInUser = localStorage.getItem('user');

    if (!loggedInUser && pathname !== '/login' && pathname !== '/register') {
      router.push('/login');
    }
    if (loggedInUser && (pathname === '/login' || pathname === '/register')) {
      const userRole = localStorage.getItem('user_role');
      if (userRole === 'admin') {
        router.push('/admin');
      } else {
        router.push('/'); // Redirect to home page instead of dashboard
      }
    }
  }, [pathname, router]);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <nav className="navbar fixed-top navbar-dark bg-dark">
        <div className="container-fluid">
          <button className="btn btn-secondary" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasNavbar" aria-controls="offcanvasNavbar">
            <span className="navbar-toggler-icon"></span>
          </button>

          <Link className="navbar-brand mx-auto fw-bold fs-4" href="/">MyCareerBuddy</Link>

          <div className="d-flex align-items-center">
            <button className="btn btn-secondary position-relative me-3" onClick={() => {
              setShowNotificationsModal(true);
              markNotificationsAsRead();
            }}>
              Notifications
              {unreadCount > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                  {unreadCount}
                  <span className="visually-hidden">unread messages</span>
                </span>
              )}
            </button>

            <div className="form-check form-switch d-flex align-items-center">
              <input className="form-check-input" type="checkbox" id="darkModeSwitch" checked={darkMode} onChange={() => setDarkMode(!darkMode)} />
            </div>
          </div>
        </div>
      </nav>

      <div className="offcanvas offcanvas-start bg-dark text-white" tabIndex={-1} id="offcanvasNavbar" aria-labelledby="offcanvasNavbarLabel">
        <div className="offcanvas-header">
          <h5 className="offcanvas-title" id="offcanvasNavbarLabel">Menu</h5>
          <button type="button" className="btn-close text-reset" data-bs-dismiss="offcanvas" aria-label="Close"></button>
        </div>
        <div className="offcanvas-body">
          <ul className="navbar-nav justify-content-end flex-grow-1 pe-3">
            <li className="nav-item">
              <Link className="nav-link" href="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" href="/discover-careers">Discover Careers</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" href="/courses-academics">Courses & Academics</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" href="/exams-entrance-tests">Exams & Entrance Tests</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" href="/roadmaps">Roadmaps</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" href="/scholarships-funding">Scholarships & Funding</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" href="/mentorship-counselling">Mentorship & Counselling</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" href="/resources-learning">Resources</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" href="/community">Community</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" href="/dashboard">Dashboard (Personal)</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" href="/interactive-tools">Interactive Tools</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" href="/compare">Compare Careers</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" href="/admin">Admin Panel</Link>
            </li>
            <li className="nav-item">
              {user ? (
                <a className="nav-link" href="#" onClick={handleLogout}>Logout ({user.name})</a>
              ) : (
                <a className="nav-link" href="#" onClick={handleLogin}>Login</a>
              )}
            </li>
          </ul>
        </div>
      </div>

      <main className="container mt-4 pt-5" style={{ flex: 1, width: '100%' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            style={{ width: '100%', minHeight: '100%' }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Notifications Modal */}
      {showNotificationsModal && (
        <div className="modal fade show" style={{ display: 'block' }} tabIndex={-1} aria-labelledby="notificationsModalLabel" aria-hidden="true">
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title" id="notificationsModalLabel">Notifications</h5>
                <button type="button" className="btn-close" aria-label="Close" onClick={() => setShowNotificationsModal(false)}></button>
              </div>
              <div className="modal-body">
                <ul className="list-group">
                  {notifications.length > 0 ? (
                    notifications.map(n => (
                      <li key={n.id} className={`list-group-item ${n.read ? '' : 'fw-bold'}`}>
                        {n.message}
                      </li>
                    ))
                  ) : (
                    <li className="list-group-item">No new notifications.</li>
                  )}
                </ul>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowNotificationsModal(false)}>Close</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Feedback Modal */}
      {showFeedbackModal && (
        <div className="modal fade show" style={{ display: 'block' }} tabIndex={-1} aria-labelledby="feedbackModalLabel" aria-hidden="true">
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title" id="feedbackModalLabel">Send Feedback</h5>
                <button type="button" className="btn-close" aria-label="Close" onClick={() => setShowFeedbackModal(false)}></button>
              </div>
              <div className="modal-body">
                <form>
                  <div className="mb-3">
                    <label htmlFor="feedbackMessage" className="form-label">Your Feedback</label>
                    <textarea className="form-control" id="feedbackMessage" rows={3}></textarea>
                  </div>
                  <button type="submit" className="btn btn-primary">Submit Feedback</button>
                </form>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowFeedbackModal(false)}>Close</button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div style={{ position: 'fixed', bottom: '20px', right: '20px', zIndex: 1000 }}>
        <button className="btn btn-info rounded-circle p-3 shadow-lg" onClick={() => setShowFeedbackModal(true)}>
          Feedback
        </button>
      </div>

      <div style={{ position: 'fixed', bottom: '80px', right: '20px', zIndex: 1000 }}>
        <button className="btn btn-primary rounded-circle p-3 shadow-lg" onClick={() => setShowAIChat(true)}>
          <MessageCircle size={24} />
        </button>
      </div>

      <AIChatPopup show={showAIChat} onClose={() => setShowAIChat(false)} />
    </div>
  );
}
