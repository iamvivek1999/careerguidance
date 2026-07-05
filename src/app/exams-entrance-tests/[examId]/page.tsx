import { Metadata } from 'next';
import Image from 'next/image';
import { loadExams } from '../../../../lib/data';

interface Exam {
  id: string;
  title: string;
  description: string;
  date: string;
  eligibility: string[];
  imageUrl: string;
}

async function getExamData(examId: string): Promise<Exam> {
  const exams: Exam[] = await loadExams();
  const exam = exams.find(e => e.id === examId);

  if (!exam) {
    return {
      id: examId,
      title: 'Exam Not Found',
      description: 'The requested exam could not be found.',
      date: 'N/A',
      eligibility: [],
      imageUrl: 'https://via.placeholder.com/600x400?text=Exam+Not+Found',
    } as Exam;
  }
  return exam;
}

export async function generateMetadata({ params }: { params: { examId: string } }): Promise<Metadata> {
  const exam = await getExamData(params.examId);

  return {
    title: exam.title,
    description: exam.description,
  };
}

export default async function ExamDetailPage({ params }: { params: { examId: string } }) {
  const exam = await getExamData(params.examId);

  return (
    <div className="container py-4">
      <h1 className="display-6 fw-bold mb-4">{exam.title}</h1>
      <div className="mb-4">
        <Image
          src={exam.imageUrl}
          alt={exam.title}
          width={1200}
          height={800}
          className="img-fluid rounded"
        />
      </div>
      <p className="lead mb-4">{exam.description}</p>
      <p className="mb-3"><strong>Date:</strong> {exam.date}</p>
      <h2 className="h4 fw-semibold mb-3">Eligibility:</h2>
      <ul className="list-unstyled">
        {exam.eligibility.map((item, index) => (
          <li key={index} className="mb-2">• {item}</li>
        ))}
      </ul>
    </div>
  );
}
