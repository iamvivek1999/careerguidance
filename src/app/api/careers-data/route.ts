import { NextResponse } from 'next/server';
import path from 'path';
import { promises as fs } from 'fs';

export async function GET() {
  // Find the absolute path to the json directory
  const jsonDirectory = path.join(process.cwd(), 'data');
  // Read the json data file
  const fileContents = await fs.readFile(jsonDirectory + '/careers.json', 'utf8');
  // Return the content of the data file in json format
  return NextResponse.json(JSON.parse(fileContents));
}
