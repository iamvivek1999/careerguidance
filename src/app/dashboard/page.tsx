'use client';

import { useState, useEffect } from 'react';

const levels = [
  { title: 'Beginner', xpRequired: 0 },
  { title: 'Explorer', xpRequired: 100 },
  { title: 'Learner', xpRequired: 250 },
  { title: 'Achiever', xpRequired: 500 },
  { title: 'Master', xpRequired: 1000 },
  { title: 'Guru', xpRequired: 2000 },
];

import useSWR from 'swr';
import { getCareers, getCourses, getExams, getRoadmaps } from '../../../lib/api'; // Import API functions
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function DashboardPage() {
  const [userXp, setUserXp] = useState(0);
  const [currentLevel, setCurrentLevel] = useState(levels[0]);
  const [progressToNextLevel, setProgressToNextLevel] = useState(0);
  const [earnedBadges, setEarnedBadges] = useState<any[]>([]);

  const [savedCareersData, setSavedCareersData] = useState<any[]>([]);
  const [savedCoursesData, setSavedCoursesData] = useState<any[]>([]);
  const [savedExamsData, setSavedExamsData] = useState<any[]>([]);
  const [savedRoadmapsData, setSavedRoadmapsData] = useState<any[]>([]);

  useEffect(() => {
    const allBadges = [
      { name: 'Early Explorer', condition: (xp: number) => xp >= 50, color: 'bg-primary' },
      { name: 'Quiz Master', condition: (xp: number, quizCompleted: boolean) => quizCompleted, color: 'bg-success' },
      { name: 'Career Navigator', condition: (xp: number) => xp >= 200, color: 'bg-info' },
      { name: 'Mentor Seeker', condition: (xp: number, quizCompleted: boolean, mentorBooked: boolean) => mentorBooked, color: 'bg-warning' },
    ];

    if (typeof window !== 'undefined') {
      const xp = parseInt(localStorage.getItem('userXp') || '0');
      setUserXp(xp);

      // Fetch saved careers
      const savedCareersIds = JSON.parse(localStorage.getItem('savedCareers') || '[]');
      if (savedCareersIds.length > 0) {
        getCareers().then(allCareers => {
          setSavedCareersData(allCareers.filter((c: any) => savedCareersIds.includes(c.id)));
        });
      }

      // Fetch saved courses
      const savedCoursesIds = JSON.parse(localStorage.getItem('savedCourses') || '[]');
      if (savedCoursesIds.length > 0) {
        getCourses().then(allCourses => {
          setSavedCoursesData(allCourses.filter((c: any) => savedCoursesIds.includes(c.id)));
        });
      }

      // Fetch viewed exams (assuming viewedExams is stored in localStorage)
      const viewedExamsIds = JSON.parse(localStorage.getItem('viewedExams') || '[]');
      if (viewedExamsIds.length > 0) {
        getExams().then(allExams => {
          setSavedExamsData(allExams.filter((e: any) => viewedExamsIds.includes(e.id)));
        });
      }

      // Fetch viewed roadmaps (assuming viewedRoadmaps is stored in localStorage)
      const viewedRoadmapsIds = JSON.parse(localStorage.getItem('viewedRoadmaps') || '[]');
      if (viewedRoadmapsIds.length > 0) {
        getRoadmaps().then(allRoadmaps => {
          setSavedRoadmapsData(allRoadmaps.filter((r: any) => viewedRoadmapsIds.includes(r.id)));
        });
      }

      let level = levels[0];
      for (let i = 0; i < levels.length; i++) {
        if (xp >= levels[i].xpRequired) {
          level = levels[i];
        } else {
          break;
        }
      }
      setCurrentLevel(level);

      const nextLevelIndex = levels.indexOf(level) + 1;
      if (nextLevelIndex < levels.length) {
        const nextLevel = levels[nextLevelIndex];
        const xpForCurrentLevel = level.xpRequired;
        const xpForNextLevel = nextLevel.xpRequired;
        const progress = ((xp - xpForCurrentLevel) / (xpForNextLevel - xpForCurrentLevel)) * 100;
        setProgressToNextLevel(progress);
      } else {
        setProgressToNextLevel(100); // Max level achieved
      }

      const completedQuiz = localStorage.getItem('quizCompleted') === 'true';
      const mentorBooked = localStorage.getItem('mentorBooking') !== null;

      const badges = allBadges.filter(badge => badge.condition(xp, completedQuiz, mentorBooked));
      setEarnedBadges(badges);
    }
  }, [userXp]);

  const hasCompletedQuiz = typeof window !== 'undefined' && localStorage.getItem('quizCompleted') === 'true';

  return (
    <div>
      <h1 className="text-center mb-4">Personal Dashboard</h1>

      {/* Take Career Quiz Button */}
      <div className="my-5 text-center">
        <Card className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white border-0">
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold mb-4">🎯 Take a Career Quiz</h2>
            <p className="mb-4">
              Discover your ideal career path with our comprehensive career assessment
            </p>
            {hasCompletedQuiz ? (
              <div className="space-y-2">
                <Link href="/quiz-report">
                  <Button variant="secondary" size="lg" className="mr-2">
                    View My Report
                  </Button>
                </Link>
                <Link href="/career-quiz">
                  <Button variant="outline" size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                    Retake Quiz
                  </Button>
                </Link>
              </div>
            ) : (
              <Link href="/career-quiz">
                <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100">
                  Start Career Quiz
                </Button>
              </Link>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Gamified Progress */}
      <div className="my-5 text-center">
        <h2>Your Progress</h2>
        {/* Backend Note: Gamification elements like badges and leaderboards would be stored in a database (e.g., MongoDB/PostgreSQL) and dynamically displayed here based on user achievements and activity. */}
        <div className="row justify-content-center mb-4">
          <div className="col-md-4">
            <div className="card p-3">
              <h5 className="card-title">XP Points</h5>
              <p className="card-text display-4">{userXp}</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card p-3">
              <h5 className="card-title">Career Level</h5>
              <p className="card-text display-4">{currentLevel.title}</p>
              <div className="progress">
                <div className="progress-bar bg-success" role="progressbar" style={{ width: `${progressToNextLevel}%` }} aria-valuenow={progressToNextLevel} aria-valuemin={0} aria-valuemax={100}></div>
              </div>
              {currentLevel.title !== 'Guru' && (
                <small className="text-muted">Next Level: {levels[levels.indexOf(currentLevel) + 1]?.title} ({levels[levels.indexOf(currentLevel) + 1]?.xpRequired} XP)</small>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Badges & Ranks */}
      <div className="my-5 p-4 border rounded text-center">
        <h2>Your Badges & Ranks</h2>
        <p className="lead">Earn points and badges for your contributions!</p>
        <div className="d-flex justify-content-center flex-wrap">
          {earnedBadges.length > 0 ? (
            earnedBadges.map((badge, index) => (
              <span key={index} className={`badge ${badge.color} text-dark me-2 mb-2`}>{badge.name}</span>
            ))
          ) : (
            <p className="text-muted">No badges earned yet. Keep exploring!</p>
          )}
        </div>
      </div>

      {/* Profile Setup */}
      <div className="my-5">
        <h2>Profile Setup</h2>
        <div className="card p-4">
          <form>
            <div className="mb-3">
              <label htmlFor="fullName" className="form-label">Full Name</label>
              <input type="text" className="form-control" id="fullName" placeholder="John Doe" />
            </div>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">Email address</label>
              <input type="email" className="form-control" id="email" placeholder="name@example.com" />
            </div>
            <button type="submit" className="btn btn-primary">Save Profile</button>
          </form>
        </div>
      </div>

      {/* Saved Careers */}
      <div className="my-5">
        <h2>Saved Careers</h2>
        <ul className="list-group">
          {savedCareersData.length > 0 ? (
            savedCareersData.map((career: any) => (
              <li key={career.id} className="list-group-item">{career.title}</li>
            ))
          ) : (
            <li className="list-group-item text-muted">No saved careers.</li>
          )}
        </ul>
      </div>

      {/* Enrolled Courses */}
      <div className="my-5">
        <h2>Enrolled Courses</h2>
        <ul className="list-group">
          {savedCoursesData.length > 0 ? (
            savedCoursesData.map((course: any) => (
              <li key={course.id} className="list-group-item">{course.title}</li>
            ))
          ) : (
            <li className="list-group-item text-muted">No enrolled courses.</li>
          )}
        </ul>
      </div>

      {/* Upcoming Exams */}
      <div className="my-5">
        <h2>Upcoming Exams</h2>
        <ul className="list-group">
          {savedExamsData.length > 0 ? (
            savedExamsData.map((exam: any) => (
              <li key={exam.id} className="list-group-item">{exam.title} - {exam.date}</li>
            ))
          ) : (
            <li className="list-group-item text-muted">No upcoming exams.</li>
          )}
        </ul>
      </div>

      {/* Saved Roadmaps */}
      <div className="my-5">
        <h2>Saved Roadmaps</h2>
        <ul className="list-group">
          {savedRoadmapsData.length > 0 ? (
            savedRoadmapsData.map((roadmap: any) => (
              <li key={roadmap.id} className="list-group-item">{roadmap.title}</li>
            ))
          ) : (
            <li className="list-group-item text-muted">No saved roadmaps.</li>
          )}
        </ul>
      </div>

      {/* Progress Tracker */}
      <div className="my-5">
        <h2>Progress Tracker</h2>
        <div className="card p-4">
          <p>Your progress towards becoming a Software Engineer:</p>
          <div className="progress">
            <div className="progress-bar" role="progressbar" style={{ width: '75%' }} aria-valuenow={75} aria-valuemin={0} aria-valuemax={100}>75%</div>
          </div>
        </div>
      </div>

      {/* Your Journey - Animated Timeline Placeholder */}
      <div className="my-5 p-4 border rounded text-center">
        <h2>Your Journey</h2>
        <p className="lead">An animated timeline of your saved careers, exams, and courses.</p>
        <div style={{ height: '200px', border: '1px dashed #ccc', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6c757d' }}>
          [Placeholder for Animated Timeline Visualization]
        </div>
      </div>

      {/* Daily Recommendation Widget */}
      <div className="my-5">
        <h2>Daily Recommendation</h2>
        <div className="card p-4 bg-light">
          <h5 className="card-title">Today’s skill to learn: Data Visualization</h5>
          <p className="card-text">Explore our courses on Tableau or Power BI.</p>
          <a href="#" className="btn btn-primary">Learn More</a>
        </div>
      </div>

      {/* Notification Center with Slide-in Popups Placeholder */}
      <div className="my-5 p-4 border rounded">
        <h2>Notification Center</h2>
        <p>Recent activities and alerts.</p>
        <ul className="list-group">
          <li className="list-group-item">You completed &quot;Introduction to Python&quot;!</li>
          <li className="list-group-item">New mentor available in your area.</li>
        </ul>
        <div className="mt-3 text-muted">
          [Placeholder for Slide-in Notification Popups]
        </div>
      </div>

      {/* AI Suggestions Based on Activity */}
      <div className="my-5">
        <h2>AI Suggestions</h2>
        <div className="card p-4">
          <p>Based on your activity, you might be interested in:</p>
          <ul>
            <li>Advanced Python for Data Science course.</li>
            <li>Mentorship session with a Senior Data Analyst.</li>
          </ul>
          {/* Backend Note: These suggestions would be dynamically generated based on stored user activity (viewed careers, saved courses, quiz results) from a backend API. */}
        </div>
      </div>

    </div>
  );
}