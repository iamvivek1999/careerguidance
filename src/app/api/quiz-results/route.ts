import { NextResponse } from 'next/server';
import { addQuizResult, getQuizResults, getQuizResultsByUserId } from '@/lib/db';

export async function POST(request: Request) {
  try {
    const quizData = await request.json();

    if (!quizData.userId || !quizData.answers) {
      return NextResponse.json(
        { message: 'User ID and answers are required' },
        { status: 400 }
      );
    }

    const result = addQuizResult({
      userId: quizData.userId,
      username: quizData.username,
      answers: quizData.answers,
      riasecType: quizData.riasecType || '',
      topCareers: quizData.topCareers || [],
      report: quizData.report || {},
    });

    return NextResponse.json({
      success: true,
      result,
    });
  } catch (error) {
    console.error('Error saving quiz results:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    if (userId) {
      const results = getQuizResultsByUserId(userId);
      return NextResponse.json(results);
    }

    // Admin can see all results
    const allResults = getQuizResults();
    return NextResponse.json(allResults);
  } catch (error) {
    console.error('Error fetching quiz results:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}
