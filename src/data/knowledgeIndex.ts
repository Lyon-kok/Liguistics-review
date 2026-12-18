import { KNOWLEDGE_PART_1 } from './knowledgePart1';
import { KNOWLEDGE_PART_2 } from './knowledgePart2';
import type { KnowledgePoint } from '../types';

export const KNOWLEDGE_POINTS: KnowledgePoint[] = [
  ...KNOWLEDGE_PART_1,
  ...KNOWLEDGE_PART_2,
];
