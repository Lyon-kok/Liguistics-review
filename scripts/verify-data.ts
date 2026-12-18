import fs from 'node:fs';
import path from 'node:path';
import { KNOWLEDGE_POINTS } from '../src/data/knowledgeIndex';
import { BRANCHES, COURSE_FOLDER_PATH, PPT_RENAME_MAP, TEACHERS } from '../src/data/metadata';
import { PRACTICE_QUESTIONS } from '../src/data/questions';
import type { ImportanceTier } from '../src/types';

let errors = 0;
function fail(msg: string) {
  console.error('FAIL:', msg);
  errors++;
}

const diskFiles = new Set(fs.readdirSync(COURSE_FOLDER_PATH));

for (const rec of PPT_RENAME_MAP) {
  if (!diskFiles.has(rec.renamedName)) {
    fail(`Missing renamed file on disk: ${path.join(COURSE_FOLDER_PATH, rec.renamedName)}`);
  }
}

const kpIds = new Set(KNOWLEDGE_POINTS.map((k) => k.id));
const qIds = new Set(PRACTICE_QUESTIONS.map((q) => q.id));

const kpTierCounts: Record<ImportanceTier, number> = { core: 0, high: 0, supplement: 0 };
const qTierCounts: Record<ImportanceTier, number> = { core: 0, high: 0, supplement: 0 };

for (const kp of KNOWLEDGE_POINTS) {
  kpTierCounts[kp.importance]++;
  if (!kp.oneLiner.trim()) fail(`KP ${kp.id} missing oneLiner`);
  if (kp.pptCore.length === 0) fail(`KP ${kp.id} has empty pptCore`);
  if (kp.citations.length === 0) fail(`KP ${kp.id} has no citations`);
  for (const c of kp.citations) {
    if (!diskFiles.has(c.file)) fail(`KP ${kp.id} cites non-existent file: ${c.file}`);
  }
  for (const qid of kp.relatedQuestionIds) {
    if (!qIds.has(qid)) fail(`KP ${kp.id} references unknown question ID: ${qid}`);
  }
}

for (const q of PRACTICE_QUESTIONS) {
  qTierCounts[q.importance]++;
  if (q.citations.length === 0) fail(`Question ${q.id} has no citations`);
  for (const c of q.citations) {
    if (!diskFiles.has(c.file)) fail(`Question ${q.id} cites non-existent file: ${c.file}`);
  }
  for (const kid of q.relatedKnowledgeIds) {
    if (!kpIds.has(kid)) fail(`Question ${q.id} references unknown knowledge ID: ${kid}`);
  }
  const weightSum = q.rubric.reduce((s, r) => s + r.weight, 0);
  if (weightSum !== q.suggestedScore) {
    fail(`Question ${q.id} rubric weights sum to ${weightSum}, expected ${q.suggestedScore}`);
  }
  if (q.wordTarget) {
    const words =
      q.modelAnswerEn.trim().match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g)?.length ?? 0;
    console.log(
      `Word-targeted model answer ${q.id}: ${words} English words (target ${q.wordTarget.min}-${q.wordTarget.max})`
    );
    if (words < q.wordTarget.min || words > q.wordTarget.max) {
      fail(
        `Question ${q.id} modelAnswerEn word count ${words} outside [${q.wordTarget.min}, ${q.wordTarget.max}]`
      );
    }
  }
}

for (const t of TEACHERS) {
  const kCount = KNOWLEDGE_POINTS.filter((k) => k.teacherId === t.id).length;
  const qCount = PRACTICE_QUESTIONS.filter((q) => q.teacherId === t.id).length;
  if (kCount < 4) fail(`Teacher ${t.id} has < 4 knowledge points (${kCount})`);
  if (qCount < 4) fail(`Teacher ${t.id} has < 4 candidate questions (${qCount})`);
  console.log(`Teacher ${t.id}: ${kCount} KPs, ${qCount} candidate questions`);
}

for (const b of BRANCHES) {
  const kCount = KNOWLEDGE_POINTS.filter((k) => k.branchId === b.id).length;
  const qCount = PRACTICE_QUESTIONS.filter((q) => q.branchId === b.id).length;
  if (kCount === 0 || qCount === 0) {
    fail(`Branch ${b.id} incomplete coverage: KP=${kCount}, Q=${qCount}`);
  }
}

for (const tier of ['core', 'high', 'supplement'] as const) {
  if (kpTierCounts[tier] === 0) fail(`No knowledge points in tier ${tier}`);
  if (qTierCounts[tier] === 0) fail(`No practice questions in tier ${tier}`);
}

console.log('KP tiers:', kpTierCounts, 'Question tiers:', qTierCounts);
console.log(
  `Verified ${KNOWLEDGE_POINTS.length} knowledge points, ${PRACTICE_QUESTIONS.length} practice questions, ${PPT_RENAME_MAP.length} PPT/PDF records.`
);

if (errors > 0) {
  console.error(`FAILED with ${errors} error(s).`);
  process.exit(1);
}
console.log('ALL DATA INTEGRITY CHECKS PASSED.');
