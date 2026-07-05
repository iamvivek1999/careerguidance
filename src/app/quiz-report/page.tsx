'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Download, ArrowLeft, CheckCircle2, Circle } from 'lucide-react';
import Link from 'next/link';

export default function QuizReportPage() {
  const router = useRouter();
  const [report, setReport] = useState<any>(null);

  useEffect(() => {
    // Try to fetch from API first, then fallback to localStorage
    const userId = localStorage.getItem('user_id');
    if (userId) {
      fetch(`/api/quiz-results?userId=${userId}`)
        .then(res => res.json())
        .then(data => {
          if (data && data.length > 0) {
            // Use the comprehensive report from the latest result
            const latestResult = data[data.length - 1];
            if (latestResult.report?.comprehensiveReport) {
              setReport(latestResult.report.comprehensiveReport);
            } else if (latestResult.report) {
              setReport(latestResult.report);
            } else {
              // Fallback to localStorage
              const savedReport = localStorage.getItem('quizReport');
              if (savedReport) {
                setReport(JSON.parse(savedReport));
              } else {
                router.push('/');
              }
            }
          } else {
            // Fallback to localStorage
            const savedReport = localStorage.getItem('quizReport');
            if (savedReport) {
              setReport(JSON.parse(savedReport));
            } else {
              router.push('/');
            }
          }
        })
        .catch(() => {
          // Fallback to localStorage on error
          const savedReport = localStorage.getItem('quizReport');
          if (savedReport) {
            setReport(JSON.parse(savedReport));
          } else {
            router.push('/');
          }
        });
    } else {
      // No userId, try localStorage
      const savedReport = localStorage.getItem('quizReport');
      if (savedReport) {
        setReport(JSON.parse(savedReport));
      } else {
        router.push('/');
      }
    }
  }, [router]);

  const handleDownloadPDF = () => {
    // Create a printable version
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const reportData = report;
    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Career Report - ${reportData?.coverPage?.riasecType || reportData?.riasecType || 'MyCareerBuddy'}</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 40px; line-height: 1.6; }
            h1 { color: #1e40af; border-bottom: 3px solid #3b82f6; padding-bottom: 10px; }
            h2 { color: #2563eb; margin-top: 30px; border-bottom: 2px solid #60a5fa; padding-bottom: 5px; }
            h3 { color: #3b82f6; margin-top: 20px; }
            .section { margin-bottom: 30px; }
            .career-list { list-style: decimal; margin-left: 20px; }
            .motivator { margin-bottom: 10px; padding: 5px; }
            .highlight { background-color: #f0f9ff; padding: 15px; border-left: 4px solid #3b82f6; margin: 10px 0; }
          </style>
        </head>
        <body>
          <h1>${reportData?.coverPage?.title || 'Your Personalized Career Report'}</h1>
          <div class="highlight">
            <p><strong>Prepared for:</strong> ${reportData?.coverPage?.userName || 'Student'}</p>
            <p><strong>Generated on:</strong> ${reportData?.coverPage?.generatedDate || new Date().toLocaleDateString()}</p>
            <p><strong>Career Type:</strong> ${reportData?.coverPage?.riasecType || reportData?.riasecType || 'N/A'}</p>
          </div>
          
          <div class="section">
            <h2>Executive Summary</h2>
            <p><strong>Interest Profile:</strong> ${reportData?.executiveSummary?.interestProfile || reportData?.interestProfile || 'N/A'}</p>
            <p><strong>Top Motivator:</strong> ${reportData?.executiveSummary?.topMotivator || reportData?.motivators?.[0]?.name || 'N/A'}</p>
            ${reportData?.executiveSummary?.keyInsights?.map((insight: string) => `<p>${insight}</p>`).join('') || ''}
          </div>
          
          <div class="section">
            <h2>Part 1: Your Personal Profile</h2>
            <h3>Your Interest Profile (RIASEC Type)</h3>
            <p>${reportData?.personalProfile?.riasecDescription || 'Based on your answers, your primary interest type is: ' + (reportData?.riasecType || 'N/A')}</p>
            
            <h3>Your Core Motivators (Work Values)</h3>
            <div>
              ${reportData?.personalProfile?.motivators?.map((m: any, i: number) => 
                `<div class="motivator">${i + 1}. ${m.name}: ${m.score}/5 - ${m.description || ''}</div>`
              ).join('') || reportData?.motivators?.map((m: any, i: number) => 
                `<div class="motivator">${i + 1}. ${m.name}: ${m.score}/5</div>`
              ).join('') || ''}
            </div>
          </div>

          <div class="section">
            <h2>Part 2: Recommended Career Paths</h2>
            <h3>Top 10 Recommended Careers</h3>
            <ol class="career-list">
              ${reportData?.recommendedCareers?.top10Careers?.map((career: any) => 
                `<li><strong>${career.name || career}</strong>${career.description ? ': ' + career.description : ''}</li>`
              ).join('') || reportData?.topCareers?.map((career: string) => `<li>${career}</li>`).join('') || ''}
            </ol>
          </div>

          <div class="section">
            <h2>Part 3: Your Action Plan</h2>
            <h3>Educational Guidance</h3>
            <p><strong>Recommended Majors:</strong> ${reportData?.actionPlan?.educationalGuidance?.recommendedMajors?.join(', ') || 'N/A'}</p>
            <p><strong>Relevant Subjects:</strong> ${reportData?.actionPlan?.educationalGuidance?.relevantSubjects?.join(', ') || 'N/A'}</p>
            
            <h3>Skill-Building Suggestions</h3>
            <p><strong>Technical Skills:</strong> ${reportData?.actionPlan?.skillBuilding?.technicalSkills?.join(', ') || 'N/A'}</p>
            <p><strong>Soft Skills:</strong> ${reportData?.actionPlan?.skillBuilding?.softSkills?.join(', ') || 'N/A'}</p>
            
            <h3>30-Day Checklist</h3>
            <ul>
              ${reportData?.actionPlan?.thirtyDayChecklist?.map((item: any) => 
                `<li>${item.task || item}</li>`
              ).join('') || ''}
            </ul>
          </div>

          <div class="section">
            <p><em><strong>Disclaimer:</strong> ${reportData?.disclaimer || 'This report is for informational purposes only and should be used as a starting point for career exploration.'}</em></p>
          </div>
        </body>
      </html>
    `;

    printWindow.document.write(htmlContent);
    printWindow.document.close();
    printWindow.print();
  };

  if (!report) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-lg text-black">Loading report...</div>
      </div>
    );
  }

  // Check if it's comprehensive report format or old format
  const isComprehensive = report.coverPage || report.executiveSummary || report.personalProfile;

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <Link href="/">
            <Button variant="outline" className="border border-gray-300 text-black hover:bg-gray-50">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </Link>
          <Button 
            onClick={handleDownloadPDF} 
            variant="outline"
            className="border-2 border-gray-600 bg-white text-black hover:bg-gray-50 font-medium"
          >
            <Download className="mr-2 h-4 w-4" />
            Download PDF
          </Button>
        </div>

        {/* Cover Page */}
        <Card className="border border-gray-200 shadow-md bg-white rounded-lg">
          <CardHeader className="pb-4 pt-6">
            <CardTitle className="text-3xl text-center font-bold text-black">
              {isComprehensive ? report.coverPage?.title : 'Your Personalized Career Report'}
            </CardTitle>
            <CardDescription className="text-center text-gray-600 pt-2">
              {isComprehensive 
                ? `Generated on ${report.coverPage?.generatedDate || new Date().toLocaleDateString()}`
                : `Generated on ${new Date().toLocaleDateString()}`
              }
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-4">
            <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-gray-600">
              <p className="text-lg text-black"><strong className="text-black">Prepared for:</strong> {isComprehensive ? report.coverPage?.userName : 'Student'}</p>
              <p className="text-lg mt-2 text-black"><strong className="text-black">Career Type:</strong> {isComprehensive ? report.coverPage?.riasecType : report.riasecType || 'N/A'}</p>
            </div>
          </CardContent>
        </Card>

        {/* Executive Summary */}
        <Card className="border border-gray-200 shadow-md bg-white rounded-lg">
          <CardHeader className="pb-3 pt-6">
            <CardTitle className="text-2xl font-bold text-black">Your Career Profile: At a Glance</CardTitle>
            <CardDescription className="text-gray-600">Executive Summary</CardDescription>
          </CardHeader>
          <CardContent className="pt-4 space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <p className="text-sm text-black mb-1 font-medium">Interest Profile</p>
                <p className="text-xl font-semibold text-black">
                  {isComprehensive ? report.executiveSummary?.interestProfile : report.interestProfile || report.riasecType}
                </p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <p className="text-sm text-black mb-1 font-medium">Top Motivator</p>
                <p className="text-xl font-semibold text-black">
                  {isComprehensive 
                    ? report.executiveSummary?.topMotivator 
                    : report.motivators?.[0]?.name || 'N/A'
                  }
                </p>
              </div>
            </div>
            {isComprehensive && report.executiveSummary?.keyInsights && (
              <div className="mt-4 space-y-2">
                <p className="font-semibold text-black">Key Insights:</p>
                {report.executiveSummary.keyInsights.map((insight: string, index: number) => (
                  <p key={index} className="text-black pl-4 border-l-2 border-gray-400">{insight}</p>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Personal Profile */}
        <Card className="border border-gray-200 shadow-md bg-white rounded-lg">
          <CardHeader className="pb-3 pt-6">
            <CardTitle className="text-2xl font-bold text-black">Part 1: Your Personal Profile</CardTitle>
            <CardDescription className="text-gray-600">Analysis of Your Quiz</CardDescription>
          </CardHeader>
          <CardContent className="pt-4 space-y-6">
            <div>
              <h3 className="text-xl font-semibold mb-3 text-black">Your Interest Profile (RIASEC Type)</h3>
              <p className="text-lg font-semibold text-gray-700 mb-2">
                {isComprehensive ? report.personalProfile?.riasecType : report.riasecType}
              </p>
              <p className="text-black leading-relaxed">
                {isComprehensive 
                  ? report.personalProfile?.riasecDescription 
                  : 'Based on your answers, this indicates your preferences for working with things, data, ideas, or people.'
                }
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-3 text-black">Your Core Motivators (Work Values)</h3>
              <div className="space-y-3">
                {(isComprehensive ? report.personalProfile?.motivators : report.motivators)?.map((motivator: any, index: number) => (
                  <div key={index} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors">
                    <div className="flex-1">
                      <span className="font-medium text-black">{motivator.name}</span>
                      {motivator.description && (
                        <p className="text-sm text-black mt-1">{motivator.description}</p>
                      )}
                    </div>
                    <div className="ml-4 flex items-center gap-2">
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-gray-600 h-2 rounded-full transition-all"
                          style={{ width: `${(motivator.score / 5) * 100}%` }}
                        />
                      </div>
                      <span className="font-semibold text-black w-12 text-right">{motivator.score}/5</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recommended Careers */}
        <Card className="border border-gray-200 shadow-md bg-white rounded-lg">
          <CardHeader className="pb-3 pt-6">
            <CardTitle className="text-2xl font-bold text-black">Part 2: Recommended Career Paths</CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            <h3 className="text-xl font-semibold mb-4 text-black">Top 10 Recommended Careers</h3>
            <div className="space-y-3">
              {(isComprehensive ? report.recommendedCareers?.top10Careers : report.topCareers)?.map((career: any, index: number) => (
                <div key={index} className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:shadow-sm transition-shadow">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-gray-700 text-white rounded-full flex items-center justify-center font-semibold">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-lg text-black">
                        {typeof career === 'string' ? career : career.name}
                      </p>
                      {career.description && (
                        <p className="text-black mt-1">{career.description}</p>
                      )}
                      {career.matchScore && (
                        <p className="text-sm text-gray-700 font-medium mt-1">Match Score: {career.matchScore}%</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Action Plan */}
        <Card className="border border-gray-200 shadow-md bg-white rounded-lg">
          <CardHeader className="pb-3 pt-6">
            <CardTitle className="text-2xl font-bold text-black">Part 3: Your Action Plan</CardTitle>
            <CardDescription className="text-gray-600">Next Steps</CardDescription>
          </CardHeader>
          <CardContent className="pt-4 space-y-6">
            {isComprehensive && report.actionPlan && (
              <>
                <div>
                  <h3 className="text-xl font-semibold mb-3 text-black">Educational Guidance</h3>
                  <div className="space-y-3">
                    <div>
                      <p className="font-medium text-black mb-2">Recommended Majors:</p>
                      <div className="flex flex-wrap gap-2">
                        {report.actionPlan.educationalGuidance?.recommendedMajors?.map((major: string, index: number) => (
                          <span key={index} className="px-3 py-1 bg-gray-100 text-black rounded-full text-sm font-medium border border-gray-200">
                            {major}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="font-medium text-black mb-2">Relevant Subjects:</p>
                      <div className="flex flex-wrap gap-2">
                        {report.actionPlan.educationalGuidance?.relevantSubjects?.map((subject: string, index: number) => (
                          <span key={index} className="px-3 py-1 bg-gray-100 text-black rounded-full text-sm font-medium border border-gray-200">
                            {subject}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3 text-black">Skill-Building & Extracurricular Suggestions</h3>
                  <div className="space-y-3">
                    <div>
                      <p className="font-medium text-black mb-2">Technical Skills:</p>
                      <div className="flex flex-wrap gap-2">
                        {report.actionPlan.skillBuilding?.technicalSkills?.map((skill: string, index: number) => (
                          <span key={index} className="px-3 py-1 bg-gray-100 text-black rounded-full text-sm font-medium border border-gray-200">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="font-medium text-black mb-2">Soft Skills:</p>
                      <div className="flex flex-wrap gap-2">
                        {report.actionPlan.skillBuilding?.softSkills?.map((skill: string, index: number) => (
                          <span key={index} className="px-3 py-1 bg-gray-100 text-black rounded-full text-sm font-medium border border-gray-200">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3 text-black">30-Day Checklist</h3>
                  <div className="space-y-2">
                    {report.actionPlan.thirtyDayChecklist?.map((item: any, index: number) => (
                      <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                        {item.completed ? (
                          <CheckCircle2 className="h-5 w-5 text-gray-600" />
                        ) : (
                          <Circle className="h-5 w-5 text-gray-400" />
                        )}
                        <span className={item.completed ? 'line-through text-gray-500' : 'text-black font-medium'}>
                          {item.task || item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
            {!isComprehensive && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-black">Educational Guidance</h3>
                  <p className="text-black">Based on your interest profile, consider majors and subjects related to {report.riasecType}.</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-black">Skill-Building Suggestions</h3>
                  <p className="text-black">Focus on developing skills relevant to your top career matches.</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-black">30-Day Checklist</h3>
                  <ul className="list-disc list-inside space-y-1 text-black">
                    <li>Research your top 3 career matches</li>
                    <li>Connect with professionals in those fields</li>
                    <li>Explore educational requirements for each career</li>
                    <li>Identify skill gaps you need to address</li>
                    <li>Create a detailed career action plan</li>
                  </ul>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Disclaimer */}
        <Card className="border border-gray-200 shadow-md bg-white rounded-lg">
          <CardContent className="pt-6">
            <p className="text-sm text-black italic leading-relaxed">
              <strong className="text-black">Disclaimer:</strong> {isComprehensive 
                ? report.disclaimer 
                : 'This report is for informational purposes only and should be used as a starting point for career exploration. We recommend consulting with career counselors for personalized guidance.'
              }
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
