import { NextResponse } from 'next/server';
import { findUserByUsername, addUser } from '@/lib/db';

export async function POST(request: Request) {
  try {
    const { username, password, email, name } = await request.json();

    if (!username || !password || !email || !name) {
      return NextResponse.json(
        { message: 'All fields are required' },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUser = findUserByUsername(username);
    if (existingUser) {
      return NextResponse.json(
        { message: 'Username already exists' },
        { status: 409 }
      );
    }

    // Create new user
    const newUser = addUser({
      username,
      password, // In production, hash this password
      email,
      name,
      role: 'student', // Default role
    });

    // Don't send password back
    const { password: _, ...userWithoutPassword } = newUser;

    return NextResponse.json({
      success: true,
      user: userWithoutPassword,
    });
  } catch (error) {
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}

