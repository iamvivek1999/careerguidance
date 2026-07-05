// Report Generator - Creates comprehensive sample reports for quiz results

export interface CareerReport {
  coverPage: {
    title: string;
    userName: string;
    generatedDate: string;
    riasecType: string;
  };
  executiveSummary: {
    interestProfile: string;
    topMotivator: string;
    top3Careers: string[];
    keyInsights: string[];
  };
  personalProfile: {
    riasecType: string;
    riasecDescription: string;
    interests: string[];
    motivators: Array<{ name: string; score: number; description: string }>;
    workStyle: {
      preferredEnvironment: string;
      workActivities: string[];
      strengths: string[];
    };
  };
  recommendedCareers: {
    top3Clusters: Array<{ name: string; careers: string[] }>;
    top10Careers: Array<{ name: string; description: string; matchScore: number }>;
    secondaryMatches: string[];
  };
  actionPlan: {
    educationalGuidance: {
      recommendedMajors: string[];
      relevantSubjects: string[];
      degrees: string[];
    };
    skillBuilding: {
      technicalSkills: string[];
      softSkills: string[];
      extracurricularSuggestions: string[];
    };
    thirtyDayChecklist: Array<{ task: string; completed: boolean }>;
  };
  disclaimer: string;
}

const riasecDescriptions: { [key: string]: { description: string; interests: string[]; environment: string; activities: string[]; strengths: string[] } } = {
  'Realistic': {
    description: 'You prefer working with tools, machines, and physical objects. You enjoy hands-on activities and practical problem-solving.',
    interests: ['Building and fixing things', 'Working outdoors', 'Using tools and machinery', 'Physical activities'],
    environment: 'Workshops, construction sites, outdoor settings, laboratories',
    activities: ['Operating machinery', 'Building structures', 'Repairing equipment', 'Following technical procedures'],
    strengths: ['Manual dexterity', 'Technical skills', 'Problem-solving', 'Attention to detail'],
  },
  'Investigative': {
    description: 'You enjoy research, analysis, and solving complex problems. You prefer intellectual challenges and scientific inquiry.',
    interests: ['Research and analysis', 'Solving complex problems', 'Scientific experiments', 'Mathematical calculations'],
    environment: 'Laboratories, research facilities, offices with analytical tools',
    activities: ['Conducting research', 'Analyzing data', 'Developing theories', 'Solving mathematical problems'],
    strengths: ['Analytical thinking', 'Research skills', 'Logical reasoning', 'Attention to detail'],
  },
  'Artistic': {
    description: 'You value creativity, self-expression, and artistic endeavors. You enjoy working in unstructured environments.',
    interests: ['Creative expression', 'Art and design', 'Writing and storytelling', 'Music and performance'],
    environment: 'Studios, creative spaces, flexible work environments',
    activities: ['Creating art', 'Designing projects', 'Writing content', 'Performing'],
    strengths: ['Creativity', 'Innovation', 'Self-expression', 'Visual thinking'],
  },
  'Social': {
    description: 'You enjoy helping others, teaching, and working with people. You value making a positive impact on others.',
    interests: ['Helping others', 'Teaching and mentoring', 'Counseling', 'Community service'],
    environment: 'Schools, hospitals, community centers, counseling offices',
    activities: ['Teaching', 'Counseling', 'Training others', 'Providing care'],
    strengths: ['Communication', 'Empathy', 'Interpersonal skills', 'Patience'],
  },
  'Enterprising': {
    description: 'You enjoy leadership, business, and influencing others. You are ambitious and goal-oriented.',
    interests: ['Business and management', 'Sales and marketing', 'Leadership', 'Entrepreneurship'],
    environment: 'Corporate offices, business settings, sales environments',
    activities: ['Managing teams', 'Selling products/services', 'Making decisions', 'Negotiating'],
    strengths: ['Leadership', 'Communication', 'Persuasion', 'Strategic thinking'],
  },
  'Conventional': {
    description: 'You prefer structured environments, organization, and working with data. You value stability and routine.',
    interests: ['Organization and planning', 'Data management', 'Following procedures', 'Administrative tasks'],
    environment: 'Offices, banks, administrative settings',
    activities: ['Organizing data', 'Maintaining records', 'Processing information', 'Following procedures'],
    strengths: ['Organization', 'Attention to detail', 'Reliability', 'Efficiency'],
  },
};

const careerDetails: { [key: string]: { description: string; matchScore: number } } = {
  'Mechanical Engineer': { description: 'Design and develop mechanical systems and devices', matchScore: 95 },
  'Software Developer': { description: 'Create and maintain software applications and systems', matchScore: 92 },
  'Graphic Designer': { description: 'Create visual concepts to communicate ideas', matchScore: 90 },
  'Teacher': { description: 'Educate students in various subjects and grade levels', matchScore: 88 },
  'Business Manager': { description: 'Oversee operations and lead teams in organizations', matchScore: 85 },
  'Accountant': { description: 'Manage financial records and prepare financial statements', matchScore: 83 },
  'Research Scientist': { description: 'Conduct experiments and research to advance knowledge', matchScore: 90 },
  'Data Analyst': { description: 'Analyze data to help organizations make informed decisions', matchScore: 88 },
  'Nurse': { description: 'Provide patient care and support in healthcare settings', matchScore: 87 },
  'Marketing Manager': { description: 'Develop and execute marketing strategies for products/services', matchScore: 85 },
};

export function generateComprehensiveReport(
  riasecType: string,
  topCareers: string[],
  motivators: Array<{ name: string; score: number }>,
  userName: string = 'Student'
): CareerReport {
  const riasecInfo = riasecDescriptions[riasecType] || riasecDescriptions['Realistic'];
  const topMotivator = motivators[0] || { name: 'Work-Life Balance', score: 5 };

  // Generate top 10 careers with descriptions
  const top10Careers = topCareers.slice(0, 10).map(career => {
    const details = careerDetails[career] || { description: `A career in ${career}`, matchScore: 80 };
    return {
      name: career,
      description: details.description,
      matchScore: details.matchScore,
    };
  });

  // Generate career clusters
  const top3Clusters = [
    {
      name: 'Primary Career Cluster',
      careers: topCareers.slice(0, 3),
    },
    {
      name: 'Secondary Career Cluster',
      careers: topCareers.slice(3, 6),
    },
    {
      name: 'Exploratory Career Cluster',
      careers: topCareers.slice(6, 9),
    },
  ];

  // Generate educational guidance based on RIASEC type
  const educationalGuidance: { [key: string]: { majors: string[]; subjects: string[]; degrees: string[] } } = {
    'Realistic': {
      majors: ['Mechanical Engineering', 'Civil Engineering', 'Construction Management', 'Industrial Technology'],
      subjects: ['Mathematics', 'Physics', 'Technical Drawing', 'Engineering'],
      degrees: ['Bachelor of Engineering', 'Associate in Applied Science', 'Technical Certificate'],
    },
    'Investigative': {
      majors: ['Computer Science', 'Mathematics', 'Physics', 'Biology', 'Chemistry'],
      subjects: ['Mathematics', 'Science', 'Research Methods', 'Statistics'],
      degrees: ['Bachelor of Science', 'Master of Science', 'PhD'],
    },
    'Artistic': {
      majors: ['Fine Arts', 'Graphic Design', 'Creative Writing', 'Music', 'Theater'],
      subjects: ['Art History', 'Design Principles', 'Creative Writing', 'Visual Arts'],
      degrees: ['Bachelor of Fine Arts', 'Bachelor of Arts', 'Master of Fine Arts'],
    },
    'Social': {
      majors: ['Education', 'Psychology', 'Social Work', 'Counseling', 'Public Health'],
      subjects: ['Psychology', 'Sociology', 'Education', 'Communication'],
      degrees: ['Bachelor of Education', 'Master of Social Work', 'Bachelor of Arts'],
    },
    'Enterprising': {
      majors: ['Business Administration', 'Marketing', 'Finance', 'Entrepreneurship', 'Management'],
      subjects: ['Business', 'Economics', 'Marketing', 'Leadership'],
      degrees: ['Bachelor of Business Administration', 'MBA', 'Bachelor of Commerce'],
    },
    'Conventional': {
      majors: ['Accounting', 'Finance', 'Business Administration', 'Information Systems'],
      subjects: ['Mathematics', 'Business', 'Accounting', 'Economics'],
      degrees: ['Bachelor of Commerce', 'Bachelor of Business Administration', 'Associate Degree'],
    },
  };

  const education = educationalGuidance[riasecType] || educationalGuidance['Realistic'];

  // Generate skill building suggestions
  const skillBuilding: { [key: string]: { technical: string[]; soft: string[]; extracurricular: string[] } } = {
    'Realistic': {
      technical: ['CAD Software', 'Welding', 'Machine Operation', 'Technical Drawing'],
      soft: ['Problem-solving', 'Attention to Detail', 'Manual Dexterity'],
      extracurricular: ['Join Technical Clubs', 'Apprenticeships', 'Workshop Projects'],
    },
    'Investigative': {
      technical: ['Programming Languages', 'Data Analysis Tools', 'Research Methods', 'Statistical Software'],
      soft: ['Critical Thinking', 'Analytical Skills', 'Research Skills'],
      extracurricular: ['Research Projects', 'Science Fairs', 'Coding Competitions'],
    },
    'Artistic': {
      technical: ['Design Software', 'Digital Media Tools', 'Photography', 'Video Editing'],
      soft: ['Creativity', 'Visual Communication', 'Self-expression'],
      extracurricular: ['Art Clubs', 'Portfolio Development', 'Creative Projects'],
    },
    'Social': {
      technical: ['Counseling Techniques', 'Educational Technology', 'Communication Tools'],
      soft: ['Empathy', 'Communication', 'Interpersonal Skills'],
      extracurricular: ['Volunteer Work', 'Tutoring', 'Community Service'],
    },
    'Enterprising': {
      technical: ['Business Software', 'Marketing Tools', 'Financial Analysis', 'Project Management'],
      soft: ['Leadership', 'Negotiation', 'Strategic Thinking'],
      extracurricular: ['Student Government', 'Business Competitions', 'Internships'],
    },
    'Conventional': {
      technical: ['Office Software', 'Accounting Software', 'Database Management', 'Spreadsheet Analysis'],
      soft: ['Organization', 'Time Management', 'Attention to Detail'],
      extracurricular: ['Administrative Roles', 'Finance Clubs', 'Data Analysis Projects'],
    },
  };

  const skills = skillBuilding[riasecType] || skillBuilding['Realistic'];

  // Generate 30-day checklist
  const thirtyDayChecklist = [
    { task: 'Research your top 3 career matches in detail', completed: false },
    { task: 'Connect with at least 2 professionals in your top career fields', completed: false },
    { task: 'Explore educational requirements and programs for your top careers', completed: false },
    { task: 'Identify 3-5 key skills you need to develop', completed: false },
    { task: 'Create a detailed 6-month career action plan', completed: false },
    { task: 'Join relevant professional organizations or online communities', completed: false },
    { task: 'Attend a career fair or networking event', completed: false },
    { task: 'Shadow a professional in your top career choice (if possible)', completed: false },
    { task: 'Update your resume/CV with relevant experiences', completed: false },
    { task: 'Set up informational interviews with professionals', completed: false },
  ];

  return {
    coverPage: {
      title: 'Your Personalized Career Report',
      userName,
      generatedDate: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      riasecType,
    },
    executiveSummary: {
      interestProfile: riasecType,
      topMotivator: topMotivator.name,
      top3Careers: topCareers.slice(0, 3),
      keyInsights: [
        `Your primary interest type is ${riasecType}, which suggests you thrive in ${riasecInfo.environment.toLowerCase()}.`,
        `Your top motivator is ${topMotivator.name}, indicating what drives you in your career.`,
        `Based on your profile, you're well-suited for careers that involve ${riasecInfo.activities.join(', ').toLowerCase()}.`,
      ],
    },
    personalProfile: {
      riasecType,
      riasecDescription: riasecInfo.description,
      interests: riasecInfo.interests,
      motivators: motivators.map(m => ({
        ...m,
        description: getMotivatorDescription(m.name),
      })),
      workStyle: {
        preferredEnvironment: riasecInfo.environment,
        workActivities: riasecInfo.activities,
        strengths: riasecInfo.strengths,
      },
    },
    recommendedCareers: {
      top3Clusters,
      top10Careers,
      secondaryMatches: topCareers.slice(10, 15),
    },
    actionPlan: {
      educationalGuidance: {
        recommendedMajors: education.majors,
        relevantSubjects: education.subjects,
        degrees: education.degrees,
      },
      skillBuilding: {
        technicalSkills: skills.technical,
        softSkills: skills.soft,
        extracurricularSuggestions: skills.extracurricular,
      },
      thirtyDayChecklist,
    },
    disclaimer: 'This report is generated based on your quiz responses and is intended for informational and exploratory purposes only. Career decisions should be made in consultation with career counselors, mentors, and after thorough research. Individual results may vary, and this report should be used as a starting point for career exploration rather than a definitive career path.',
  };
}

function getMotivatorDescription(name: string): string {
  const descriptions: { [key: string]: string } = {
    'Financial Rewards': 'You value high compensation and financial security as primary motivators in your career.',
    'Job Security': 'You prioritize stability and long-term employment security in your career choices.',
    'Helping Others': 'You are motivated by the opportunity to make a positive impact on others\' lives.',
    'Work-Life Balance': 'You value flexibility and the ability to maintain a healthy balance between work and personal life.',
    'Leadership': 'You are motivated by opportunities to lead, influence, and make strategic decisions.',
    'Prestige': 'You value recognition, status, and respect that comes with certain career positions.',
    'Creativity': 'You are motivated by opportunities to express yourself creatively and work on innovative projects.',
    'Autonomy': 'You value independence and the freedom to manage your own work and make decisions.',
  };
  return descriptions[name] || 'This motivator is important to you in your career choices.';
}

