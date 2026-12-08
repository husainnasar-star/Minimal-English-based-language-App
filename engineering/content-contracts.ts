/**
 * Proposed staging contracts; extracted-v1. No application implementation.
 * Raw JSON preserves original fields. Content is imported, not approved.
 */
export type Locale = 'uz' | 'en' | 'ar' | 'ru' | 'id' | 'zh';
export type Json = null | boolean | number | string | Json[] | { [key: string]: Json };
export type LocalizedText = Partial<Record<Locale, string>>;
export type Stage = 'presentation' | 'concept_check' | 'discovery' | 'drill' | 'production' | 'personalization';
export type ContentStatus = 'imported-needs-review' | 'needs-authoring' | 'approved';
export interface ExtractedUnit {
  id: string; title: LocalizedText; grammarFocus?: string; scalabilityLevel?: number;
  lessonIds: string[]; dialogueIds: string[]; mission?: Json; contrastiveTurns: Json[];
  recycling?: Json; source: string; contentStatus: ContentStatus;
}
export interface ExtractedLesson {
  id: string; unitId: string; title: LocalizedText; grammarTarget?: string;
  function: LocalizedText; cardIds: string[]; dialogueIds: string[];
  flowModel?: string; grammarCoverage?: Json; recyclingStats?: Json; source: string;
}
export interface DialogueReference {
  dialogue_id: string; line_index: number; speaker?: string; bubble_text?: string;
  [key: string]: Json | undefined;
}
export interface ExtractedCard {
  id: string; unitId: string; lessonId: string; headword: string; chunk: string;
  text: LocalizedText; pos?: string; category?: string; priority?: number; type?: string;
  introducedIn?: string; tags: string[]; dialogueRef?: DialogueReference | null;
  grammarTable?: Json; activityIds: string[]; source: string; raw: Record<string, Json>;
}
export interface ActivityBase {
  id: string; cardId: string; lessonId: string; stage: Stage; ordinal: number;
  source: string; raw: Record<string, Json>; contentStatus: ContentStatus;
}
export interface Presentation extends ActivityBase {
  stage: 'presentation'; prompt: LocalizedText; model: string;
  mirror?: string | null; hybrid?: string | null; scaffold?: Json; audioRef?: string | null;
}
export interface Choice extends ActivityBase {
  stage: 'concept_check'; kind: string; legacyKind?: string; prompt: string;
  instruction: string; options: { id: string; label: string; correct: boolean }[];
}
export interface Discovery extends ActivityBase {
  stage: 'discovery'; prompt: string; sentence?: string | null; highlightTokens: string[];
  grammarToken?: string | null; formFocus?: string | null; explanation: LocalizedText;
  miniRule?: string | null; options: Json[];
}
export interface Drill extends ActivityBase {
  stage: 'drill'; anchors: Json[]; practiceItems: Json[];
}
export interface Production extends ActivityBase {
  stage: 'production'; prompt: LocalizedText; model: string; acceptedAnswers: string[];
  hints: Json[]; trap?: Json; success?: Json;
}
export interface Personalization extends ActivityBase {
  stage: 'personalization'; prompt: LocalizedText; focusPattern: string;
  acceptedPatterns: string[]; success?: Json; failureMessage?: string | null;
}
export type ExtractedActivity = Presentation | Choice | Discovery | Drill | Production | Personalization;
export interface ExtractedDialogue {
  id: string; unitId: string; title: string; setting: string; characters: string[];
  context: Record<string, Json>; lineIds: string[]; source: string;
}
export interface ExtractedDialogueLine {
  id: string; dialogueId: string; index: number; speaker: string; text: LocalizedText;
  mirror?: string | null; targets: Json[]; masteryKey?: string | null;
  audioRef?: string | null; raw: Record<string, Json>;
}
/** Proposed runtime contracts below are not derived legacy records. */
export type EvidenceKind = 'viewed' | 'practiced' | 'assisted' | 'independent' | 'retained' | 'legacyPracticed';
export type ResponseMode = 'choice' | 'type' | 'arrange' | 'record';
export interface ActivityResult {
  resultId: string; learnerId: string; lessonAttemptId: string; activityId: string;
  contentVersion: string; evaluationVersion: string; responseMode: ResponseMode;
  response: Json; correct: boolean; independent: boolean; hintCount: number;
  modelRevealed: boolean; attemptNumber: number; errorTags: string[];
  elapsedMs?: number; occurredAtUtc: string;
}
export interface TargetEvidence {
  id: string; learnerId: string; targetId: string; kind: EvidenceKind;
  resultId?: string; occurredAtUtc: string; contentVersion: string;
}
export interface LessonPlan {
  id: string; lessonId: string; contentVersion: string; orderedActivityIds: string[];
  requiredActivityIds: string[]; optionalActivityIds: string[];
  exitActivityIds: string[]; corePointsByActivity: Record<string, number>;
  passThresholdPct: number; policyVersion: string;
}
export interface LessonAttempt {
  id: string; learnerId: string; lessonId: string; planId: string;
  mode: 'learner' | 'teacherPreview' | 'teacherAttributed'; selectedStudentId?: string;
  state: 'inProgress' | 'needsPractice' | 'readyToCommit' | 'passed' | 'abandoned';
  cursorActivityId: string; responseMode?: ResponseMode; draft?: Json;
  startedAtUtc: string; completedAtUtc?: string; completionTransactionId?: string;
}
export interface RewardEvent {
  id: string; uniqueKey: string; learnerId: string; lessonAttemptId: string;
  kind: 'lessonXP' | 'badge' | 'milestone'; amount?: number; badgeId?: string;
  occurredAtUtc: string;
}
export interface MirrorSegment {
  id: string; nativeText: string; englishText: string; role?: string;
  protectedTarget?: boolean;
}
