import { Metadata } from 'next';
import Image from 'next/image';
import { loadCourses } from '../../../../lib/data';

interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
  duration: string;
  imageUrl: string;
}

async function getCourseData(courseId: string): Promise<Course> {
  const courses: Course[] = await loadCourses();
  const course = courses.find(c => c.id === courseId);

  if (!course) {
    return {
      id: courseId,
      title: 'Course Not Found',
      description: 'The requested course could not be found.',
      instructor: 'N/A',
      duration: 'N/A',
      imageUrl: 'https://via.placeholder.com/400x250?text=Course+Not+Found',
    } as Course;
  }
  return course;
}

export async function generateMetadata({ params }: { params: { courseId: string } }): Promise<Metadata> {
  const course = await getCourseData(params.courseId);

  return {
    title: course.title,
    description: course.description,
  };
}

export default async function CourseDetailPage({ params }: { params: { courseId: string } }) {
  const course = await getCourseData(params.courseId);

  return (
    <div className="container py-4">
      <h1 className="display-6 fw-bold mb-4">{course.title}</h1>
      <div className="mb-4">
        <Image
          src={course.imageUrl}
          alt={course.title}
          width={1200}
          height={800}
          className="img-fluid rounded"
        />
      </div>
      <p className="mb-3"><strong>Instructor:</strong> {course.instructor}</p>
      <p className="mb-3"><strong>Duration:</strong> {course.duration}</p>
      <p className="lead mb-4">{course.description}</p>
    </div>
  );
}
