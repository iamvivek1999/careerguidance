'use client';

import { useState } from 'react';
import useSWR from 'swr';
import Link from 'next/link'; // Added for personality quiz recommendations
import { getCareers } from '../../../lib/api'; // Import from lib/api.ts

export default function InteractiveToolsPage() {
  const { data: careers, error: careersError } = useSWR('all-careers', getCareers);

  const [selectedCareer, setSelectedCareer] = useState('');
  const [yearsOfExperience, setYearsOfExperience] = useState(0);
  const [estimatedSalary, setEstimatedSalary] = useState('');

  const [selectedCareerForSkills, setSelectedCareerForSkills] = useState('');
  const [userSkills, setUserSkills] = useState('');
  const [skillGapResult, setSkillGapResult] = useState<any>(null);

  const [showPersonalityQuiz, setShowPersonalityQuiz] = useState(false);
  const [currentPersonalityQuestionIndex, setCurrentPersonalityQuestionIndex] = useState(0);
  const [personalityAnswers, setPersonalityAnswers] = useState<string[]>([]);
  const [personalityRecommendations, setPersonalityRecommendations] = useState<any[]>([]);

  const personalityQuizQuestions = [
    {
      question: "Are you more of a 'thinker' or a 'feeler'?",
      options: [
        { text: "Thinker (logical, objective)", careerType: "Technology" },
        { text: "Feeler (empathetic, harmonious)", careerType: "Healthcare" },
      ],
    },
    {
      question: "Do you prefer working with data or people?",
      options: [
        { text: "Data (analysis, patterns)", careerType: "Data" },
        { text: "People (interaction, service)", careerType: "Business" },
      ],
    },
  ];

  const handlePersonalityAnswer = (careerType: string) => {
    setPersonalityAnswers([...personalityAnswers, careerType]);
    if (currentPersonalityQuestionIndex < personalityQuizQuestions.length - 1) {
      setCurrentPersonalityQuestionIndex(currentPersonalityQuestionIndex + 1);
    } else {
      // Quiz finished, calculate recommendations
      const careerTypeCounts: { [key: string]: number } = {};
      personalityAnswers.forEach(answer => {
        careerTypeCounts[answer] = (careerTypeCounts[answer] || 0) + 1;
      });

      const sortedCareerTypes = Object.keys(careerTypeCounts).sort((a, b) => careerTypeCounts[b] - careerTypeCounts[a]);
      const topCareerType = sortedCareerTypes[0];

      const filteredRecommendations = careers.filter((career: any) =>
        career.description.toLowerCase().includes(topCareerType.toLowerCase()) ||
        career.title.toLowerCase().includes(topCareerType.toLowerCase())
      );
      setPersonalityRecommendations(filteredRecommendations.slice(0, 3)); // Show top 3
    }
  };

  const resetPersonalityQuiz = () => {
    setShowPersonalityQuiz(false);
    setCurrentPersonalityQuestionIndex(0);
    setPersonalityAnswers([]);
    setPersonalityRecommendations([]);
  };

  const mockCareerSkills: { [key: string]: string[] } = {
    'software-engineer': ['Python', 'JavaScript', 'Data Structures', 'Algorithms', 'Git', 'Problem Solving'],
    'data-scientist': ['Python', 'R', 'Statistics', 'Machine Learning', 'SQL', 'Data Visualization'],
    'ux-designer': ['User Research', 'Wireframing', 'Prototyping', 'Usability Testing', 'Figma', 'Communication'],
  };

  const analyzeSkills = () => {
    if (!selectedCareerForSkills || !userSkills) {
      setSkillGapResult({ required: [], missing: [] });
      return;
    }

    const requiredSkills = mockCareerSkills[selectedCareerForSkills] || [];
    const userSkillsArray = userSkills.split(',').map(s => s.trim()).filter(s => s !== '');

    const missingSkills = requiredSkills.filter(skill =>
      !userSkillsArray.some(userSkill => userSkill.toLowerCase() === skill.toLowerCase())
    );

    setSkillGapResult({ required: requiredSkills, missing: missingSkills });
  };

  const calculateSalary = () => {
    if (!selectedCareer || !careers) {
      setEstimatedSalary('Please select a career.');
      return;
    }

    const career = careers.find((c: any) => c.id === selectedCareer);
    if (!career || !career.salary) {
      setEstimatedSalary('Salary data not available for this career.');
      return;
    }

    // Simple mock calculation: base salary + (experience * 5% of base)
    const salaryRange = career.salary.replace(/[^0-9-]/g, ''); // Remove non-numeric except hyphen
    const [minSalaryStr, maxSalaryStr] = salaryRange.split('-');
    const baseSalary = parseInt(minSalaryStr) || 0;

    if (baseSalary === 0) {
      setEstimatedSalary('Salary data not available for this career.');
      return;
    }

    const calculatedSalary = baseSalary + (baseSalary * yearsOfExperience * 0.05);
    setEstimatedSalary(`${calculatedSalary.toLocaleString()}`);
  };

  if (careersError) return <div>Failed to load careers for salary calculation.</div>;
  if (!careers) return <div>Loading careers for salary calculation...</div>;

  return (
    <div>
      <h1 className="text-center mb-4">Interactive Tools</h1>

      {/* Personality Test */}
      <div className="my-5 text-center">
        <h2>Personality Test</h2>
        <p>Discover your personality type (MBTI, Holland Codes) and how it relates to careers.</p>
        <button className="btn btn-primary btn-lg" onClick={() => setShowPersonalityQuiz(true)}>Take Test</button>

        {showPersonalityQuiz && (
          <div className="modal fade show" style={{ display: 'block' }} tabIndex={-1} aria-labelledby="personalityQuizModalLabel" aria-hidden="true">
            <div className="modal-dialog modal-lg">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title" id="personalityQuizModalLabel">Personality Quiz</h5>
                  <button type="button" className="btn-close" aria-label="Close" onClick={resetPersonalityQuiz}></button>
                </div>
                <div className="modal-body">
                  {currentPersonalityQuestionIndex < personalityQuizQuestions.length ? (
                    <div>
                      <h4 className="mb-4">{personalityQuizQuestions[currentPersonalityQuestionIndex].question}</h4>
                      <div className="list-group">
                        {personalityQuizQuestions[currentPersonalityQuestionIndex].options.map((option, index) => (
                          <button
                            key={index}
                            className="list-group-item list-group-item-action"
                            onClick={() => handlePersonalityAnswer(option.careerType)}
                          >
                            {option.text}
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div>
                      <h4 className="mb-4">Your Recommended Careers:</h4>
                      {personalityRecommendations.length > 0 ? (
                        <div className="row">
                          {personalityRecommendations.map((career) => (
                            <div key={career.id} className="col-md-4 mb-4">
                              <div className="card career-card">
                                <div className="card-body">
                                  <h5 className="card-title">{career.title}</h5>
                                  <p className="card-text">{career.description}</p>
                                  <Link href={`/discover-careers/${career.id}`} className="btn btn-outline-primary">
                                    View Details
                                  </Link>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p>No specific recommendations found based on your answers. Explore all careers!</p>
                      )}
                      <button className="btn btn-primary mt-3" onClick={resetPersonalityQuiz}>Retake Quiz</button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Skill Gap Analysis */}
      <div className="my-5">
        <h2>Skill Gap Analysis</h2>
        <div className="card p-4">
          <div className="mb-3">
            <label htmlFor="careerSelectSkills" className="form-label">Select Desired Career</label>
            <select className="form-select" id="careerSelectSkills" value={selectedCareerForSkills} onChange={(e) => setSelectedCareerForSkills(e.target.value)}>
              <option value="">Choose...</option>
              {careers.map((career: any) => (
                <option key={career.id} value={career.id}>{career.title}</option>
              ))}
            </select>
          </div>
          <div className="mb-3">
            <label htmlFor="userSkillsInput" className="form-label">Your Skills (comma-separated)</label>
            <input type="text" className="form-control" id="userSkillsInput" value={userSkills} onChange={(e) => setUserSkills(e.target.value)} placeholder="e.g., Python, Data Analysis, Communication" />
          </div>
          <button className="btn btn-primary" onClick={analyzeSkills}>Analyze Skill Gap</button>

          {skillGapResult && (
            <div className="mt-3">
              <h4>Required Skills for {careers.find((c: any) => c.id === selectedCareerForSkills)?.title}:</h4>
              <ul className="list-group">
                {skillGapResult.required.map((skill: string, index: number) => (
                  <li key={index} className="list-group-item">{skill}</li>
                ))}
              </ul>
              <h4 className="mt-3">Your Missing Skills:</h4>
              <ul className="list-group">
                {skillGapResult.missing.length > 0 ? (
                  skillGapResult.missing.map((skill: string, index: number) => (
                    <li key={index} className="list-group-item list-group-item-danger">{skill}</li>
                  ))
                ) : (
                  <li className="list-group-item list-group-item-success">You have all required skills!</li>
                )}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Salary Calculator */}
      <div className="my-5">
        <h2>Salary Calculator</h2>
        <div className="card p-4">
          <div className="mb-3">
            <label htmlFor="careerSelect" className="form-label">Select Career</label>
            <select className="form-select" id="careerSelect" value={selectedCareer} onChange={(e) => setSelectedCareer(e.target.value)}>
              <option value="">Choose...</option>
              {careers.map((career: any) => (
                <option key={career.id} value={career.id}>{career.title}</option>
              ))}
            </select>
          </div>
          <div className="mb-3">
            <label htmlFor="experienceInput" className="form-label">Years of Experience</label>
            <input type="number" className="form-control" id="experienceInput" value={yearsOfExperience} onChange={(e) => setYearsOfExperience(parseInt(e.target.value) || 0)} min="0" />
          </div>
          <button className="btn btn-primary" onClick={calculateSalary}>Calculate Estimated Salary</button>
          {estimatedSalary && (
            <div className="mt-3 alert alert-info">
              <strong>Estimated Salary:</strong> {estimatedSalary}
            </div>
          )}
        </div>
      </div>

      {/* Skill Gap Analysis */}
      <div className="my-5 text-center">
        <h2>Skill Gap Analysis</h2>
        <p>Identify the skills you need to acquire for your target career.</p>
        <a href="#" className="btn btn-primary btn-lg">Analyze Skills</a>
      </div>

      {/* Resume Builder */}
      <div className="my-5 text-center">
        <h2>Resume Builder</h2>
        <p>Create a professional resume that stands out.</p>
        <a href="#" className="btn btn-primary btn-lg">Build Resume</a>
      </div>

      {/* Interview Question Bank */}
      <div className="my-5 text-center">
        <h2>Interview Question Bank</h2>
        <p>Practice common interview questions and prepare your answers.</p>
        <a href="#" className="btn btn-primary btn-lg">Practice Questions</a>
      </div>

      {/* Career Timeline Simulator */}
      <div className="my-5 text-center">
        <h2>Career Timeline Simulator</h2>
        <p>Visualize your career progression and plan milestones.</p>
        <a href="#" className="btn btn-primary btn-lg">Simulate Timeline</a>
      </div>

    </div>
  );
}