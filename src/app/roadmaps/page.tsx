'use client';

import Link from 'next/link';
import { loadRoadmaps } from '../../../lib/data';
import useAuthCheck from '../../hooks/useAuthCheck';
import { useState, useEffect } from 'react'; // Import useState and useEffect

interface Roadmap {
  id: string;
  title: string;
  description: string;
}

// getRoadmapList can remain async, but will be called inside useEffect
async function getRoadmapList(): Promise<Roadmap[]> {
  const roadmaps: Roadmap[] = await loadRoadmaps();
  return roadmaps;
}

export default function RoadmapsPage() { // Removed async
  useAuthCheck(); // This is now valid

  const [roadmaps, setRoadmaps] = useState<Roadmap[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRoadmaps = async () => {
      try {
        const data = await getRoadmapList();
        setRoadmaps(data);
      } catch (err) {
        setError('Failed to load roadmaps.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchRoadmaps();
  }, []); // Empty dependency array means it runs once on mount

  if (loading) {
    return <div className="container text-center py-5">Loading roadmaps...</div>;
  }

  if (error) {
    return <div className="container text-center py-5 text-danger">{error}</div>;
  }

  return (
    <div className="container reveal">
      <h1 className="display-5 fw-bold mb-3 text-center">Career Roadmaps</h1>
      <p className="text-center text-muted mb-5">Step-by-step guides to your dream profession.</p>

      <div className="row g-4">
        {roadmaps.length === 0 && <p className="text-center">No roadmaps found.</p>}
        {roadmaps.map((roadmap) => (
          <div key={roadmap.id} className="col-md-6 col-lg-4">
            <div className="card h-100 hover-shadow">
              <div className="card-body">
                <h2 className="h5 card-title mb-2">{roadmap.title}</h2>
                <p className="card-text text-muted">{roadmap.description}</p>
                <Link href={`/roadmaps/${roadmap.id}`} className="btn btn-outline-primary">
                  View Roadmap
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}