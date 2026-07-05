'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/components/ui/use-toast';
import { Loader2, ArrowRight, ArrowLeft, CheckCircle } from 'lucide-react';
import { generateComprehensiveReport } from '@/lib/reportGenerator';

// Section 1: Interest Questions (12 questions)
const interestQuestions = [
  'I enjoy working with tools, fixing broken machinery, or building something physical.',
  'I am interested in conducting experiments or deep research to uncover new knowledge.',
  'I like to express myself through writing, painting, music, or other creative ways.',
  'I feel satisfaction when I can help or teach people to overcome personal or academic challenges.',
  'I would enjoy managing a team, leading projects, or selling a product or idea.',
  'I am good at organizing data, filing documents, and working accurately with numbers and details.',
  'I prefer a job that involves being outdoors or being active rather than sitting at a desk all day.',
  'I like solving complex puzzles or theoretical problems, even if there is no immediate practical use.',
  'I prefer an environment where I can dress informally and where there are few strict rules or routines.',
  'I am good at explaining difficult concepts to others in a clear and understandable way.',
  'I would enjoy having the power to make major decisions and take calculated risks in business.',
  'I thrive in an environment where everything is carefully planned and standard procedures are followed.',
];

// Section 2: Motivator Questions (8 questions)
const motivatorQuestions = [
  'A high salary and financial rewards are extremely important to me.',
  'Having a stable, secure job with a predictable future is a top priority.',
  'I need a career where I can help others or contribute to the good of society.',
  'It is important for me to have a job that provides a lot of flexibility and good work-life balance.',
  'I want a career where I can be a leader, have influence, and make important decisions.',
  'Having a career that is prestigious and earns me recognition from others is important.',
  'I need a job where I can be creative, original, and express my unique ideas.',
  'I want a job that gives me independence and the freedom to manage my own time (autonomy).',
];

// Rating options
const ratingOptions = [
  { value: 5, label: 'Strongly Agree' },
  { value: 4, label: 'Agree' },
  { value: 3, label: 'Neutral' },
  { value: 2, label: 'Disagree' },
  { value: 1, label: 'Strongly Disagree' },
];

// RIASEC mapping for interest questions
const riasecMapping = [
  'R', // Realistic
  'I', // Investigative
  'A', // Artistic
  'S', // Social
  'E', // Enterprising
  'C', // Conventional
  'R', // Realistic
  'I', // Investigative
  'A', // Artistic
  'S', // Social
  'E', // Enterprising
  'C', // Conventional
];

export default function CareerQuizPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [currentSection, setCurrentSection] = useState(1);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<{
    section1: number[];
    section2: number[];
  }>({
    section1: new Array(12).fill(0),
    section2: new Array(8).fill(0),
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const questions = currentSection === 1 ? interestQuestions : motivatorQuestions;
  const currentAnswer = currentSection === 1 
    ? answers.section1[currentQuestion] 
    : answers.section2[currentQuestion];

  const handleAnswer = (value: number) => {
    if (currentSection === 1) {
      const newAnswers = [...answers.section1];
      newAnswers[currentQuestion] = value;
      setAnswers({ ...answers, section1: newAnswers });
    } else {
      const newAnswers = [...answers.section2];
      newAnswers[currentQuestion] = value;
      setAnswers({ ...answers, section2: newAnswers });
    }
  };

  const handleNext = () => {
    if (currentAnswer === 0) {
      toast({
        title: 'Please answer the question',
        description: 'You must select an answer before continuing.',
        variant: 'destructive',
      });
      return;
    }

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      if (currentSection === 1) {
        setCurrentSection(2);
        setCurrentQuestion(0);
      } else {
        handleSubmit();
      }
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    } else if (currentSection === 2) {
      setCurrentSection(1);
      setCurrentQuestion(interestQuestions.length - 1);
    }
  };

  const calculateRIASEC = () => {
    const scores: { [key: string]: number } = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
    
    answers.section1.forEach((answer, index) => {
      const type = riasecMapping[index];
      scores[type] += answer;
    });

    // Find dominant type
    const sortedTypes = Object.entries(scores).sort((a, b) => b[1] - a[1]);
    return sortedTypes[0][0];
  };

  const generateReport = () => {
    const riasecType = calculateRIASEC();
    const riasecTypes = {
      R: 'Realistic',
      I: 'Investigative',
      A: 'Artistic',
      S: 'Social',
      E: 'Enterprising',
      C: 'Conventional',
    };

    // Sample career recommendations based on RIASEC type
    const careerMap: { [key: string]: string[] } = {
      R: ['Mechanical Engineer', 'Electrician', 'Construction Manager', 'Automotive Technician', 'Plumber', 'Carpenter', 'Welder', 'Aircraft Mechanic', 'HVAC Technician', 'Surveyor'],
      I: ['Research Scientist', 'Data Analyst', 'Software Developer', 'Biologist', 'Chemist', 'Physicist', 'Mathematician', 'Pharmacist', 'Medical Researcher', 'Statistician'],
      A: ['Graphic Designer', 'Musician', 'Writer', 'Actor', 'Photographer', 'Interior Designer', 'Fashion Designer', 'Architect', 'Art Director', 'Animator'],
      S: ['Teacher', 'Counselor', 'Social Worker', 'Nurse', 'Psychologist', 'Therapist', 'Human Resources Specialist', 'Physical Therapist', 'Speech Pathologist', 'School Principal'],
      E: ['Business Manager', 'Sales Manager', 'Entrepreneur', 'Marketing Manager', 'Real Estate Agent', 'Lawyer', 'Politician', 'Event Planner', 'Public Relations Specialist', 'Financial Advisor'],
      C: ['Accountant', 'Banker', 'Administrative Assistant', 'Office Manager', 'Bookkeeper', 'Data Entry Clerk', 'Insurance Agent', 'Tax Preparer', 'Compliance Officer', 'Auditor'],
    };

    const topCareers = careerMap[riasecType] || [];
    const motivators = calculateMotivators();
    const riasecTypeName = riasecTypes[riasecType];
    
    // Get user name for report
    const user = localStorage.getItem('user');
    const userName = user ? JSON.parse(user).name || 'Student' : 'Student';

    // Generate comprehensive report
    const comprehensiveReport = generateComprehensiveReport(
      riasecTypeName,
      topCareers,
      motivators,
      userName
    );

    return {
      riasecType: riasecTypeName,
      topCareers,
      interestProfile: riasecTypeName,
      motivators,
      answers,
      comprehensiveReport, // Include the full comprehensive report
    };
  };

  const calculateMotivators = () => {
    const motivatorLabels = [
      'Financial Rewards',
      'Job Security',
      'Helping Others',
      'Work-Life Balance',
      'Leadership',
      'Prestige',
      'Creativity',
      'Autonomy',
    ];

    const scores = answers.section2.map((score, index) => ({
      name: motivatorLabels[index],
      score,
    }));

    return scores.sort((a, b) => b.score - a.score);
  };

  const handleSubmit = async () => {
    if (answers.section2.some(a => a === 0)) {
      toast({
        title: 'Please complete all questions',
        description: 'You must answer all questions before submitting.',
        variant: 'destructive',
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const report = generateReport();
      const userId = localStorage.getItem('user_id');
      const username = localStorage.getItem('username') || 'User';

      const response = await fetch('/api/quiz-results', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId,
          username,
          answers,
          riasecType: report.riasecType,
          topCareers: report.topCareers,
          report,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to save quiz results');
      }

      // Store both basic report and comprehensive report in localStorage
      localStorage.setItem('quizReport', JSON.stringify(report.comprehensiveReport || report));
      localStorage.setItem('quizCompleted', 'true');

      toast({
        title: 'Quiz completed!',
        description: 'Your career report has been generated.',
      });

      router.push('/quiz-report');
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to submit quiz',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const progress = ((currentSection - 1) * 12 + currentQuestion + 1) / 20 * 100;

  const handleLeaveQuiz = () => {
    if (confirm('Are you sure you want to leave the quiz? Your progress will be saved.')) {
      router.push('/');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-4 flex justify-end">
          <Button
            variant="outline"
            onClick={handleLeaveQuiz}
            className="border border-gray-300 text-gray-700 hover:bg-gray-50"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Leave Quiz
          </Button>
        </div>
        <Card className="border border-gray-200 shadow-md bg-white rounded-lg">
          <CardHeader className="pb-4 pt-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <CardTitle className="text-2xl font-bold text-gray-800">
                  Career Quiz
                </CardTitle>
                <CardDescription className="text-gray-600 mt-1">
                  Section {currentSection}: {currentSection === 1 ? 'Your Interests' : 'Your Core Motivators'}
                </CardDescription>
              </div>
              <div className="text-sm text-gray-700 font-medium bg-gray-100 px-3 py-1 rounded-full">
                Question {currentQuestion + 1} of {questions.length}
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-4">
              <div
                className="bg-gray-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </CardHeader>
          <CardContent className="space-y-6 pt-6">
            <div>
              <h3 className="text-lg font-semibold mb-4 text-black">
                {questions[currentQuestion]}
              </h3>
              <div className="space-y-3">
                {ratingOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleAnswer(option.value)}
                    className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                      currentAnswer === option.value
                        ? 'border-gray-600 bg-gray-100 shadow-sm'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-black">
                        {option.value} - {option.label}
                      </span>
                      {currentAnswer === option.value && (
                        <CheckCircle className="h-5 w-5 text-gray-600" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-between pt-4">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentSection === 1 && currentQuestion === 0}
                className="border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Previous
              </Button>
              <Button
                onClick={handleNext}
                disabled={isSubmitting}
                className="border border-gray-600 bg-gray-700 text-white hover:bg-gray-800 shadow-sm"
              >
                {currentSection === 2 && currentQuestion === questions.length - 1
                  ? isSubmitting
                    ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Submitting...
                        </>
                      )
                    : 'Submit Quiz'
                  : (
                      <>
                        Next
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </>
                    )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

