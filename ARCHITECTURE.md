# MyCareerBuddy - Project Architecture

## 📐 Overview

MyCareerBuddy is a Next.js 14 full-stack application built with TypeScript, providing career counselling, mentorship, and career path guidance. The application uses the App Router architecture with server-side and client-side components.

---

## 🏗️ Technology Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **UI Library**: React 18
- **Styling**: 
  - Tailwind CSS 4.1
  - Bootstrap 5.3
- **UI Components**: Radix UI (Label, Slot, Toast)
- **Forms**: React Hook Form
- **Animations**: Framer Motion
- **Data Fetching**: SWR (React Hooks for Data Fetching)
- **Icons**: Lucide React

### Backend
- **Runtime**: Node.js
- **API**: Next.js API Routes (Server Actions)
- **Database**: JSON File-based (local storage)
- **File System**: Node.js `fs` module

### Development Tools
- **Linting**: ESLint with Next.js config
- **Type Checking**: TypeScript 5
- **Build Tool**: Next.js (Turbopack)

---

## 📁 Project Structure

```
mycareerbuddy/
├── src/                          # Source code
│   ├── app/                      # Next.js App Router directory
│   │   ├── api/                  # API Routes (Backend endpoints)
│   │   │   ├── auth/             # Authentication endpoints
│   │   │   │   ├── login/        # POST /api/auth/login
│   │   │   │   └── register/     # POST /api/auth/register
│   │   │   ├── quiz-results/     # POST /api/quiz-results
│   │   │   ├── careers-data/     # GET /api/careers-data
│   │   │   ├── courses-data/     # GET /api/courses-data
│   │   │   ├── exams-data/       # GET /api/exams-data
│   │   │   ├── mentors-data/     # GET /api/mentors-data
│   │   │   ├── resources-data/   # GET /api/resources-data
│   │   │   ├── roadmaps-data/    # GET /api/roadmaps-data
│   │   │   ├── scholarships-data/# GET /api/scholarships-data
│   │   │   ├── community-data/  # GET /api/community-data
│   │   │   ├── recommendations/  # GET /api/recommendations
│   │   │   ├── search/           # GET /api/search
│   │   │   └── book-mentor/      # POST /api/book-mentor
│   │   │
│   │   ├── admin/                # Admin dashboard
│   │   │   └── page.tsx
│   │   ├── dashboard/            # Student dashboard
│   │   │   └── page.tsx
│   │   ├── login/                # Login page
│   │   │   └── page.tsx
│   │   ├── register/             # Registration page
│   │   │   └── page.tsx
│   │   ├── career-quiz/          # Career assessment quiz
│   │   │   └── page.tsx
│   │   ├── quiz-report/          # Quiz results report
│   │   │   └── page.tsx
│   │   ├── discover-careers/     # Career discovery
│   │   │   ├── [careerId]/       # Dynamic career detail page
│   │   │   │   ├── layout.tsx
│   │   │   │   └── page.tsx
│   │   │   └── page.tsx
│   │   ├── courses-academics/    # Courses listing
│   │   │   ├── [courseId]/       # Dynamic course detail
│   │   │   └── page.tsx
│   │   ├── exams-entrance-tests/ # Entrance exams
│   │   │   ├── [examId]/         # Dynamic exam detail
│   │   │   └── page.tsx
│   │   ├── roadmaps/             # Career roadmaps
│   │   │   ├── [roadmapId]/      # Dynamic roadmap detail
│   │   │   └── page.tsx
│   │   ├── mentorship-counselling/# Mentorship page
│   │   │   └── page.tsx
│   │   ├── scholarships-funding/ # Scholarships
│   │   │   └── page.tsx
│   │   ├── resources-learning/   # Learning resources
│   │   │   └── page.tsx
│   │   ├── community/            # Community page
│   │   │   └── page.tsx
│   │   ├── compare/              # Career comparison
│   │   │   └── page.tsx
│   │   ├── interactive-tools/   # Interactive tools
│   │   │   └── page.tsx
│   │   │
│   │   ├── layout.tsx            # Root layout (wraps all pages)
│   │   ├── ClientLayout.tsx      # Client-side layout wrapper
│   │   ├── page.tsx              # Home page (redirects to login/dashboard)
│   │   ├── globals.css           # Global styles
│   │   ├── loading.tsx           # Loading component
│   │   ├── not-found.tsx         # 404 page
│   │   ├── robots.ts             # SEO robots.txt
│   │   └── sitemap.ts            # SEO sitemap
│   │
│   ├── components/                # Reusable React components
│   │   ├── layout/                # Layout components
│   │   │   ├── AdminLayout.tsx    # Admin sidebar layout
│   │   │   ├── IndustryLayout.tsx # Industry sidebar layout
│   │   │   └── StudentLayout.tsx  # Student sidebar layout
│   │   ├── ui/                    # UI primitives (shadcn/ui style)
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── input.tsx
│   │   │   ├── label.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── toast.tsx
│   │   │   ├── toaster.tsx
│   │   │   └── use-toast.tsx
│   │   ├── AIChatPopup.tsx        # AI chat component
│   │   └── ProtectedRoute.tsx    # Route protection component
│   │
│   ├── contexts/                  # React Context providers
│   │   └── AuthContext.tsx        # Authentication state management
│   │
│   ├── hooks/                     # Custom React hooks
│   │   └── useAuthCheck.ts        # Authentication check hook
│   │
│   └── lib/                       # Utility libraries
│       ├── db.ts                  # Database operations (JSON file I/O)
│       └── utils.ts               # Utility functions (cn, etc.)
│
├── data/                          # Data storage (JSON files)
│   ├── db/                        # Database files
│   │   ├── users.json             # User accounts
│   │   └── quiz-results.json      # Quiz results
│   ├── careers.json               # Career data
│   ├── courses.json               # Course data
│   ├── exams.json                 # Exam data
│   ├── mentors.json               # Mentor data
│   ├── resources.json             # Resource data
│   ├── roadmaps.json              # Roadmap data
│   ├── scholarships.json          # Scholarship data
│   └── community.json             # Community data
│
├── public/                        # Static assets
│   ├── images/                    # Image assets
│   │   ├── logo.png
│   │   ├── google.png
│   │   └── [other images]
│   └── manifest.webmanifest       # PWA manifest
│
├── components/                    # Legacy components (possibly unused)
├── lib/                           # Legacy lib files (possibly unused)
│
├── client/                        # Separate client folder (reference)
│   └── src/                       # Original React Router implementation
│
├── package.json                   # Dependencies and scripts
├── tsconfig.json                  # TypeScript configuration
├── next.config.mjs                # Next.js configuration
├── tailwind.config.js             # Tailwind CSS configuration
└── .eslintrc.json                 # ESLint configuration

```

---

## 🔄 Application Flow

### 1. Authentication Flow

```
User visits / → Redirects to /login
  ↓
User enters credentials → POST /api/auth/login
  ↓
Backend validates → Reads from data/db/users.json
  ↓
Success → Store in localStorage + AuthContext
  ↓
Redirect based on role:
  - admin → /admin
  - student → /dashboard
  - industry → /industry
```

### 2. Registration Flow

```
User visits /register
  ↓
User fills form → POST /api/auth/register
  ↓
Backend creates user → Writes to data/db/users.json
  ↓
Success → Redirect to /login
```

### 3. Career Quiz Flow

```
User clicks "Take Career Quiz" → /career-quiz
  ↓
User answers 20 questions (12 interests + 8 motivators)
  ↓
Submit → POST /api/quiz-results
  ↓
Backend calculates RIASEC type → Writes to data/db/quiz-results.json
  ↓
Redirect to /quiz-report → Display personalized report
```

### 4. Admin Dashboard Flow

```
Admin logs in → /admin
  ↓
View all quiz reports → GET /api/quiz-results
  ↓
View user details → Read from data/db/users.json
  ↓
View system health → Display statistics
```

---

## 🗄️ Database Schema

### Users (`data/db/users.json`)
```typescript
interface User {
  id: string;
  username: string;
  password: string; // Plain text (should be hashed in production)
  email: string;
  name: string;
  role: 'admin' | 'student';
  createdAt: string;
}
```

### Quiz Results (`data/db/quiz-results.json`)
```typescript
interface QuizResult {
  id: string;
  userId: string;
  username: string;
  answers: {
    section1: number[]; // 12 interest questions (1-5 scale)
    section2: number[]; // 8 motivator questions (1-5 scale)
  };
  riasecType: string; // Calculated RIASEC type
  topCareers: string[]; // Recommended careers
  completedAt: string;
}
```

---

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Quiz
- `POST /api/quiz-results` - Submit quiz results
- `GET /api/quiz-results` - Get quiz results (admin)

### Data Retrieval
- `GET /api/careers-data` - Get all careers
- `GET /api/courses-data` - Get all courses
- `GET /api/exams-data` - Get all exams
- `GET /api/mentors-data` - Get all mentors
- `GET /api/resources-data` - Get all resources
- `GET /api/roadmaps-data` - Get all roadmaps
- `GET /api/scholarships-data` - Get all scholarships
- `GET /api/community-data` - Get community data

### Other
- `GET /api/recommendations` - Get personalized recommendations
- `GET /api/search` - Search functionality
- `POST /api/book-mentor` - Book a mentorship session

---

## 🎨 Component Architecture

### Layout Components
- **RootLayout** (`src/app/layout.tsx`): Wraps entire app, provides AuthProvider
- **ClientLayout** (`src/app/ClientLayout.tsx`): Client-side wrapper with auth checks
- **AdminLayout**: Sidebar navigation for admin pages
- **StudentLayout**: Sidebar navigation for student pages
- **IndustryLayout**: Sidebar navigation for industry pages

### Page Components
- All pages are Server Components by default (Next.js 14)
- Use `'use client'` directive for interactive components
- Pages handle their own data fetching via API routes

### UI Components
- Built using Radix UI primitives
- Styled with Tailwind CSS
- Follows shadcn/ui component patterns

---

## 🔐 Authentication & Authorization

### Authentication Context
- **AuthContext** (`src/contexts/AuthContext.tsx`): Manages global auth state
- Stores user data in `localStorage`
- Provides `login()`, `logout()`, and `user` state

### Route Protection
- **ProtectedRoute** (`src/components/ProtectedRoute.tsx`): HOC for protected routes
- **ClientLayout**: Checks authentication and redirects
- Role-based access control (admin, student, industry)

### Session Management
- User data stored in `localStorage`
- Keys: `user`, `user_id`, `user_role`, `username`
- No server-side sessions (stateless)

---

## 📊 Data Flow

### Server-Side Data
```
API Route → Reads JSON file → Returns JSON response
```

### Client-Side Data
```
Component → SWR hook → Fetches from API → Updates UI
```

### State Management
- **Global State**: React Context (AuthContext)
- **Local State**: React useState/useReducer
- **Server State**: SWR for data fetching
- **Form State**: React Hook Form

---

## 🚀 Deployment Architecture

### Build Process
```bash
npm run build  # Next.js builds optimized production bundle
```

### Output
- Static pages (SSG)
- Server components (SSR)
- API routes (Node.js server)
- Static assets (public folder)

### Environment
- **Development**: `npm run dev` (localhost:3000)
- **Production**: `npm run start` (Node.js server)

---

## 🔧 Configuration Files

### `next.config.mjs`
- Image optimization settings
- Remote image patterns

### `tsconfig.json`
- TypeScript compiler options
- Path aliases (`@/*` → `./src/*`)

### `tailwind.config.js`
- Tailwind CSS configuration
- Custom theme settings

### `.eslintrc.json`
- ESLint rules for Next.js

---

## 📝 Key Design Patterns

1. **App Router Pattern**: Next.js 14 file-based routing
2. **Server/Client Components**: Separation of concerns
3. **API Routes**: Server-side endpoints
4. **Context Pattern**: Global state management
5. **Component Composition**: Reusable UI components
6. **File-based Database**: JSON file storage (simple, local)

---

## 🔄 Migration Notes

### From React Router to Next.js
- Converted routes to Next.js App Router
- Replaced `react-router-dom` with `next/navigation`
- Migrated from `useNavigate` to `useRouter`
- Converted pages to Next.js page components

### Legacy Code
- `client/` folder contains original React Router implementation
- `components/` and `lib/` at root may contain legacy code

---

## 🎯 Future Improvements

1. **Database Migration**: Move from JSON files to PostgreSQL/MongoDB
2. **Authentication**: Implement JWT tokens and server-side sessions
3. **File Upload**: Add image upload functionality
4. **Real-time Features**: Add WebSocket support for chat
5. **Testing**: Add unit and integration tests
6. **CI/CD**: Set up automated deployment pipeline
7. **Caching**: Implement Redis for better performance
8. **Security**: Add password hashing, rate limiting, CSRF protection

---

## 📚 Dependencies Summary

### Core
- `next`: ^14.2.31
- `react`: ^18
- `react-dom`: ^18
- `typescript`: ^5

### UI & Styling
- `tailwindcss`: ^4.1.11
- `bootstrap`: ^5.3.3
- `framer-motion`: ^12.23.12
- `lucide-react`: ^0.539.0

### Forms & Validation
- `react-hook-form`: ^7.64.0

### Data Fetching
- `swr`: ^2.3.5

### UI Components
- `@radix-ui/react-label`: ^2.1.8
- `@radix-ui/react-slot`: ^1.2.4
- `@radix-ui/react-toast`: ^1.2.15

### Utilities
- `clsx`: ^2.1.1
- `class-variance-authority`: ^0.7.1
- `tailwind-merge`: ^3.3.1

---

## 🎓 Learning Resources

- [Next.js 14 Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

---

**Last Updated**: 2024
**Version**: 0.1.0

