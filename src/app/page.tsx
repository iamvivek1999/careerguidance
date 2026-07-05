'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Target, BookOpen, Users, TrendingUp, Award, FileText } from 'lucide-react';
import { motion } from 'framer-motion';

export default function HomePage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [hasQuizResult, setHasQuizResult] = useState(false);

  useEffect(() => {
    // Check authentication
    const savedUser = localStorage.getItem('user');
    if (!savedUser) {
      router.push('/login');
      return;
    }

    try {
      const userData = JSON.parse(savedUser);
      setUser(userData);

      // Check if user has completed quiz
      const userId = localStorage.getItem('user_id');
      if (userId) {
        fetch(`/api/quiz-results?userId=${userId}`)
          .then(res => res.json())
          .then(data => {
            if (data && data.length > 0) {
              setHasQuizResult(true);
            }
          })
          .catch(() => {
            // Quiz results not found or error
          });
      }

      // Redirect admin to admin panel
      if (userData.role === 'admin') {
        router.push('/admin');
        return;
      }
    } catch (error) {
      router.push('/login');
    }
  }, [router]);

  if (!user) {
    return null; // Will redirect
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-12">
        {/* Hero Section with Quiz Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Discover your ideal career path with our personalized assessment and guidance
          </p>

          {/* Prominent Quiz Button - Clean White Card */}
          <Card className="max-w-2xl mx-auto mb-8 shadow-md border border-gray-200 bg-white rounded-lg">
            <CardHeader className="pb-6 pt-8">
              <div className="flex justify-center mb-4">
                <div className="bg-gray-200 rounded-full p-4 shadow-sm">
                  <Target className="h-12 w-12 text-gray-600" />
                </div>
              </div>
              <CardTitle className="text-3xl text-center font-bold text-gray-700 mb-2">
                Take a Career Quiz
              </CardTitle>
              <CardDescription className="text-center text-base text-gray-600 mt-2">
                Answer 20 questions about your interests and motivators to discover your ideal career path
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 pb-8">
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                {hasQuizResult ? (
                  <>
                    <Link href="/career-quiz">
                      <Button 
                        variant="outline" 
                        size="lg" 
                        className="text-base px-6 py-3 border-2 border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                      >
                        <Target className="mr-2 h-4 w-4" />
                        Retake Quiz
                      </Button>
                    </Link>
                    <Link href="/quiz-report">
                      <Button 
                        variant="outline" 
                        size="lg" 
                        className="text-base px-6 py-3 border-2 border-gray-300 bg-white text-gray-800 hover:bg-gray-50 font-medium"
                      >
                        <FileText className="mr-2 h-4 w-4" />
                        View My Report
                      </Button>
                    </Link>
                  </>
                ) : (
                  <Link href="/career-quiz">
                    <Button 
                      variant="outline" 
                      size="lg" 
                      className="text-base px-8 py-3 border-2 border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                    >
                      <Target className="mr-2 h-4 w-4" />
                      Start Career Quiz
                    </Button>
                  </Link>
                )}
              </div>
              <p className="text-sm text-gray-600 text-center">
                Takes approximately 5-10 minutes to complete
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Links Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-center text-gray-800 mb-8">
            Explore Career Resources
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Card className="hover:shadow-md transition-all duration-300 border border-gray-200 bg-white rounded-lg">
              <CardHeader className="pb-3">
                <BookOpen className="h-6 w-6 text-gray-600 mb-2" />
                <CardTitle className="text-lg text-gray-800">Discover Careers</CardTitle>
                <CardDescription className="text-sm text-gray-600">
                  Explore different career paths and find the perfect match for you
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-2 pb-4">
                <Link href="/discover-careers">
                  <Button variant="outline" className="w-full border border-gray-300 text-gray-700 hover:bg-gray-50">
                    Explore Careers
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-all duration-300 border border-gray-200 bg-white rounded-lg">
              <CardHeader className="pb-3">
                <Users className="h-6 w-6 text-gray-600 mb-2" />
                <CardTitle className="text-lg text-gray-800">Mentorship</CardTitle>
                <CardDescription className="text-sm text-gray-600">
                  Connect with experienced mentors for career guidance
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-2 pb-4">
                <Link href="/mentorship-counselling">
                  <Button variant="outline" className="w-full border border-gray-300 text-gray-700 hover:bg-gray-50">
                    Find a Mentor
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-all duration-300 border border-gray-200 bg-white rounded-lg">
              <CardHeader className="pb-3">
                <TrendingUp className="h-6 w-6 text-gray-600 mb-2" />
                <CardTitle className="text-lg text-gray-800">My Dashboard</CardTitle>
                <CardDescription className="text-sm text-gray-600">
                  View your progress, saved items, and personalized recommendations
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-2 pb-4">
                <Link href="/dashboard">
                  <Button variant="outline" className="w-full border border-gray-300 text-gray-700 hover:bg-gray-50">
                    Go to Dashboard
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-all duration-300 border border-gray-200 bg-white rounded-lg">
              <CardHeader className="pb-3">
                <Award className="h-6 w-6 text-gray-600 mb-2" />
                <CardTitle className="text-lg text-gray-800">Courses & Exams</CardTitle>
                <CardDescription className="text-sm text-gray-600">
                  Browse courses and entrance exams to advance your career
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-2 pb-4">
                <Link href="/courses-academics">
                  <Button variant="outline" className="w-full border border-gray-300 text-gray-700 hover:bg-gray-50">
                    View Courses
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-all duration-300 border border-gray-200 bg-white rounded-lg">
              <CardHeader className="pb-3">
                <FileText className="h-6 w-6 text-gray-600 mb-2" />
                <CardTitle className="text-lg text-gray-800">Roadmaps</CardTitle>
                <CardDescription className="text-sm text-gray-600">
                  Follow step-by-step career roadmaps to achieve your goals
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-2 pb-4">
                <Link href="/roadmaps">
                  <Button variant="outline" className="w-full border border-gray-300 text-gray-700 hover:bg-gray-50">
                    View Roadmaps
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-all duration-300 border border-gray-200 bg-white rounded-lg">
              <CardHeader className="pb-3">
                <Award className="h-6 w-6 text-gray-600 mb-2" />
                <CardTitle className="text-lg text-gray-800">Scholarships</CardTitle>
                <CardDescription className="text-sm text-gray-600">
                  Find funding opportunities for your education
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-2 pb-4">
                <Link href="/scholarships-funding">
                  <Button variant="outline" className="w-full border border-gray-300 text-gray-700 hover:bg-gray-50">
                    View Scholarships
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
