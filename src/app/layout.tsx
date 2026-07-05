import 'bootstrap/dist/css/bootstrap.css';
import './globals.css'; // Import the new global CSS file
import Script from 'next/script';
import ClientLayout from './ClientLayout';
import { AuthProvider } from '../contexts/AuthContext';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: {
    default: 'MyCareerBuddy – Career Counselling, Mentorship, and Roadmaps',
    template: '%s | MyCareerBuddy',
  },
  description: 'Personalized career counselling, mentorship, courses, exams, roadmaps, and resources to help you find and grow in the right career path.',
  applicationName: 'MyCareerBuddy',
  keywords: ['career counselling', 'mentorship', 'courses', 'exams', 'roadmaps', 'scholarships', 'career guidance'],
  authors: [{ name: 'MyCareerBuddy' }],
  openGraph: {
    title: 'MyCareerBuddy – Career Counselling, Mentorship, and Roadmaps',
    description: 'Discover careers, compare paths, and connect with mentors. Your guided journey to a fulfilling career.',
    url: '/',
    siteName: 'MyCareerBuddy',
    images: [{ url: '/images/logo.png' }],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MyCareerBuddy – Career Counselling, Mentorship, and Roadmaps',
    description: 'Personalized career guidance and tools to help you grow.',
    images: ['/images/logo.png'],
  },
  icons: {
    icon: '/images/logo.png',
    shortcut: '/images/logo.png',
    apple: '/images/logo.png',
  },
  manifest: '/manifest.webmanifest',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" style={{ height: '100%', width: '100%', margin: 0, padding: 0 }}>
      <body style={{ minHeight: '100vh', width: '100%', margin: 0, padding: 0 }}>
        <script suppressHydrationWarning dangerouslySetInnerHTML={{
          __html: `
            (function() {
              const savedMode = localStorage.getItem('darkMode');
              if (savedMode === 'true') {
                document.documentElement.classList.add('dark-mode');
              }
            })();
          `,
        }} />
        <AuthProvider>
          <ClientLayout>
            {children}
          </ClientLayout>
        </AuthProvider>
        <Script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js" integrity="sha384-YvpcrYf0tY3lHB60NNkmXc5s9fDVZLESaAA55NDzOxhy9GkcIdslK1eN7N6jIeHz" crossOrigin="anonymous" />
      </body>
    </html>
  );
}