// No more path or fs imports

import careersData from '../data/careers.json';
import coursesData from '../data/courses.json';
import examsData from '../data/exams.json';
import roadmapsData from '../data/roadmaps.json';
import communityData from '../data/community.json';
import resourcesData from '../data/resources.json';
import mentorsData from '../data/mentors.json';
import scholarshipsData from '../data/scholarships.json';


export async function loadCareers() {
  return careersData;
}

export async function loadCourses() {
  return coursesData;
}

export async function loadExams() {
  return examsData;
}

export async function loadRoadmaps() {
  return roadmapsData;
}

export async function loadCommunity() {
  return communityData;
}

export async function loadResources() {
  return resourcesData;
}

export async function loadMentors() {
  return mentorsData;
}

export async function loadScholarships() {
  return scholarshipsData;
}