import fs from 'fs';
import path from 'path';

const DB_DIR = path.join(process.cwd(), 'data', 'db');
const USERS_FILE = path.join(DB_DIR, 'users.json');
const QUIZ_RESULTS_FILE = path.join(DB_DIR, 'quiz-results.json');

// Ensure DB directory exists
function ensureDbDir() {
  if (typeof window === 'undefined' && !fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR, { recursive: true });
  }
}

// Initialize files if they don't exist
function ensureFiles() {
  if (typeof window !== 'undefined') return; // Client-side
  
  ensureDbDir();
  
  if (!fs.existsSync(USERS_FILE)) {
    fs.writeFileSync(USERS_FILE, JSON.stringify([]), 'utf-8');
  }

  if (!fs.existsSync(QUIZ_RESULTS_FILE)) {
    fs.writeFileSync(QUIZ_RESULTS_FILE, JSON.stringify([]), 'utf-8');
  }
}

ensureFiles();

// User interface
export interface User {
  id: string;
  username: string;
  password: string; // In production, hash this
  email: string;
  name: string;
  role: 'admin' | 'student';
  createdAt: string;
}

// Quiz Result interface
export interface QuizResult {
  id: string;
  userId: string;
  username: string;
  answers: {
    section1: number[]; // Interest questions (12 questions)
    section2: number[]; // Motivator questions (8 questions)
  };
  riasecType: string;
  topCareers: string[];
  report: any;
  completedAt: string;
}

// Read users from file
export function getUsers(): User[] {
  if (typeof window !== 'undefined') return []; // Client-side
  try {
    ensureFiles();
    const data = fs.readFileSync(USERS_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

// Write users to file
export function saveUsers(users: User[]): void {
  if (typeof window !== 'undefined') return; // Client-side
  ensureFiles();
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), 'utf-8');
}

// Add user
export function addUser(user: Omit<User, 'id' | 'createdAt'>): User {
  if (typeof window !== 'undefined') {
    throw new Error('addUser can only be called server-side');
  }
  const users = getUsers();
  const newUser: User = {
    ...user,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };
  users.push(newUser);
  saveUsers(users);
  return newUser;
}

// Find user by username
export function findUserByUsername(username: string): User | undefined {
  const users = getUsers();
  return users.find(u => u.username === username);
}

// Find user by id
export function findUserById(id: string): User | undefined {
  const users = getUsers();
  return users.find(u => u.id === id);
}

// Read quiz results from file
export function getQuizResults(): QuizResult[] {
  if (typeof window !== 'undefined') return []; // Client-side
  try {
    ensureFiles();
    const data = fs.readFileSync(QUIZ_RESULTS_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

// Write quiz results to file
export function saveQuizResults(results: QuizResult[]): void {
  if (typeof window !== 'undefined') return; // Client-side
  ensureFiles();
  fs.writeFileSync(QUIZ_RESULTS_FILE, JSON.stringify(results, null, 2), 'utf-8');
}

// Add quiz result
export function addQuizResult(result: Omit<QuizResult, 'id' | 'completedAt'>): QuizResult {
  if (typeof window !== 'undefined') {
    throw new Error('addQuizResult can only be called server-side');
  }
  const results = getQuizResults();
  const newResult: QuizResult = {
    ...result,
    id: Date.now().toString(),
    completedAt: new Date().toISOString(),
  };
  results.push(newResult);
  saveQuizResults(results);
  return newResult;
}

// Get quiz results by user id
export function getQuizResultsByUserId(userId: string): QuizResult[] {
  const results = getQuizResults();
  return results.filter(r => r.userId === userId);
}

// Initialize sample users if they don't exist
export function initializeSampleUsers(): void {
  if (typeof window !== 'undefined') return; // Client-side
  
  const users = getUsers();
  
  const sampleUsers: Omit<User, 'id' | 'createdAt'>[] = [
    {
      username: 'admin01',
      password: 'admin123', // In production, hash passwords
      email: 'admin@mycareerbuddy.com',
      name: 'Admin User',
      role: 'admin',
    },
    {
      username: 'student01',
      password: 'stud123',
      email: 'student01@example.com',
      name: 'Student One',
      role: 'student',
    },
    {
      username: 'student02',
      password: 'stud456',
      email: 'student02@example.com',
      name: 'Student Two',
      role: 'student',
    },
  ];

  sampleUsers.forEach(sampleUser => {
    const existing = users.find(u => u.username === sampleUser.username);
    if (!existing) {
      addUser(sampleUser);
    }
  });
}

// Initialize on import (server-side only)
if (typeof window === 'undefined') {
  initializeSampleUsers();
}

