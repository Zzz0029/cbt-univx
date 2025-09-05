import { NextResponse } from 'next/server';
import { Question } from '@/lib/types';

const questions: Question[] = [
  {
    id: 1,
    text: 'What is the capital of France?',
    options: ['Paris', 'London', 'Berlin', 'Madrid'],
    correctAnswer: 'Paris',
  },
  {
    id: 2,
    text: 'What is 2 + 2?',
    options: ['3', '4', '5', '6'],
    correctAnswer: '4',
  },
  {
    id: 3,
    text: 'What is the largest planet in our solar system?',
    options: ['Mars', 'Jupiter', 'Saturn', 'Earth'],
    correctAnswer: 'Jupiter',
  },
];

export async function GET() {
  return NextResponse.json(questions);
}

export async function POST(request: Request) {
  const answers = await request.json();
  console.log('Received answers:', answers);
  return NextResponse.json({ message: 'Answers received' });
}
