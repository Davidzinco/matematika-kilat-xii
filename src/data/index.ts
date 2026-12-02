import { bab1Data } from './bab1';
import { bab2Data } from './bab2';
import { bab3Data } from './bab3';
import { bab4Data } from './bab4';
import { quizPart1 } from './quizPart1';
import { quizPart2 } from './quizPart2';
import type { ChapterData, QuizQuestion } from '../types/math';

export const ALL_CHAPTERS: ChapterData[] = [
  bab1Data,
  bab2Data,
  bab3Data,
  bab4Data,
];

export const ALL_QUIZ_QUESTIONS: QuizQuestion[] = [
  ...quizPart1,
  ...quizPart2,
].sort((a, b) => a.id - b.id);

export { bab1Data, bab2Data, bab3Data, bab4Data, quizPart1, quizPart2 };
