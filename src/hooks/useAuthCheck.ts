import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';

const useAuthCheck = () => {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const user = localStorage.getItem('user');

    // Allow access to homepage and login page without authentication
    if (pathname === '/' || pathname === '/login') {
      return;
    }

    // If not logged in, redirect to login page
    if (!user) {
      alert('Please log in to access this content.');
      router.push('/login');
    }
  }, [pathname, router]);
};

export default useAuthCheck;
