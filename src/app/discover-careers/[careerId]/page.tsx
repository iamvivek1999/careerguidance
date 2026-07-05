import Image from 'next/image';
import { loadCareers } from '../../../../lib/data';

interface Career {
  id: string;
  title: string;
  category?: string;
  description?: string;
  salaryRange?: string;
  image?: string;
  skills?: string[];
  education?: string[];
}

async function getCareerData(careerId: string): Promise<Career> {
  const careers: Career[] = await loadCareers();
  const career = careers.find(c => c.id === careerId);

  if (!career) {
    return {
      id: careerId,
      title: 'Career Not Found',
      description: 'The requested career could not be found.',
      image: 'https://via.placeholder.com/600x400?text=Career+Not+Found',
      salaryRange: 'N/A',
    } as Career;
  }
  return career;
}

export default async function CareerDetailPage({ params }: { params: { careerId: string } }) {
  const career = await getCareerData(params.careerId);

  return (
    <div className="container py-4">
      <h1 className="display-6 fw-bold mb-4">{career.title}</h1>
      <div className="mb-4">
        <Image
          src={career.image || 'https://via.placeholder.com/600x400?text=No+Image'}
          alt={career.title}
          width={1200}
          height={800}
          className="img-fluid rounded"
        />
      </div>
      <p className="lead">{career.description}</p>
    </div>
  );
}
