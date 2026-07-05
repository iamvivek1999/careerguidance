const BASE_URL = '/api';

export const fetcher = async (url: string) => {
  const res = await fetch(url);
  if (!res.ok) {
    const error = new Error('An error occurred while fetching the data.');
    // Attach extra info to the error object.
    // @ts-ignore
    error.info = await res.json();
    // @ts-ignore
    error.status = res.status;
    throw error;
  }
  return res.json();
};

export const getCareers = async () => {
  return fetcher(`${BASE_URL}/careers-data`);
};

export const getCareerById = async (id: string) => {
  const careers = await getCareers();
  return careers.find((career: any) => career.id === id);
};

export const getCourses = async () => {
  return fetcher(`${BASE_URL}/courses-data`);
};

export const getCourseById = async (id: string) => {
  const courses = await getCourses();
  return courses.find((course: any) => course.id === id);
};

export const getExams = async () => {
  return fetcher(`${BASE_URL}/exams-data`);
};

export const getExamById = async (id: string) => {
  const exams = await getExams();
  return exams.find((exam: any) => exam.id === id);
};

export const getRoadmaps = async () => {
  return fetcher(`${BASE_URL}/roadmaps-data`);
};

export const getRoadmapById = async (id: string) => {
  const roadmaps = await getRoadmaps();
  return roadmaps.find((roadmap: any) => roadmap.id === id);
};

export const getScholarships = async () => {
  return fetcher(`${BASE_URL}/scholarships-data`);
};

export const getMentors = async () => {
  return fetcher(`${BASE_URL}/mentors-data`);
};

export const getResources = async () => {
  return fetcher(`${BASE_URL}/resources-data`);
};

export const getCommunityData = async () => {
  return fetcher(`${BASE_URL}/community-data`);
};

export const searchData = async (query: string) => {
  return fetcher(`${BASE_URL}/search?q=${query}`);
};
