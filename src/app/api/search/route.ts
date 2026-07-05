import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q');

  // Backend Note:
  // This API route would typically perform a live search against a database or search index.
  // The search results would be filtered based on the 'query' parameter.
  // Example:
  // const searchResults = await searchService.performSearch(query);

  // Simulate search results
  const allItems = [
    { id: '1', type: 'career', title: 'Software Engineer', description: 'Builds software.' },
    { id: '2', type: 'career', title: 'Data Scientist', description: 'Analyzes data.' },
    { id: '3', type: 'exam', title: 'UPSC Civil Services Exam', description: 'Government exam.' },
    { id: '4', type: 'roadmap', title: 'Software Engineer Roadmap', description: 'Steps to become a SE.' },
    { id: '5', type: 'course', title: 'Introduction to Python', description: 'Learn Python basics.' },
  ];

  const filteredResults = query
    ? allItems.filter(item =>
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase())
      )
    : allItems;

  return NextResponse.json(filteredResults);
}
