export type RegionId =
  | 'foundations'
  | 'rag-tools'
  | 'frameworks-patterns'
  | 'memory-multiagent'
  | 'optimization-data'
  | 'evals-benchmarks'
  | 'safety-frontier';

export type EdgeRelation = 'foundation' | 'contrast' | 'solution';

export type ProgressStatus = 'unseen' | 'needs_review' | 'mastered';

export type PracticeMode = 'random' | 'region' | 'quiz' | 'lesson' | 'review' | 'graph';

export interface ChoiceOption {
  id: string;
  label: string;
  feedback: string;
}

export interface IslandComparison {
  leftTitle: string;
  leftText: string;
  rightTitle: string;
  rightText: string;
}

export interface IslandKnowledge {
  title: string;
  paragraphs: string[];
  comparison?: IslandComparison;
}

export interface LessonExample {
  title: string;
  lines: string[];
  caption?: string;
}

export interface LessonTable {
  headers: string[];
  rows: string[][];
}

export interface LessonSection {
  heading: string;
  paragraphs: string[];
  callout?: string;
  example?: LessonExample;
  table?: LessonTable;
}

export interface Lesson {
  id: string;
  regionId: RegionId;
  orderIndex: number;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  sections: LessonSection[];
  summary: string;
  notebookId?: string;
}

export interface LessonWithMeta extends Lesson {
  completed: boolean;
  completedAt: string | null;
  islandIds: string[];
  masteredIslandCount: number;
}

export interface Region {
  id: RegionId;
  name: string;
  description: string;
  orderIndex: number;
  color: string;
  centerX: number;
  centerY: number;
}

export interface Quiz {
  id: string;
  regionId: RegionId;
  title: string;
  description: string;
  orderIndex: number;
}

export interface Island {
  id: string;
  regionId: RegionId;
  quizId: string;
  lessonId?: string;
  orderInQuiz: number;
  shortTitle: string;
  prompt: string;
  snippetLines?: string[];
  options: ChoiceOption[];
  correctOptionId: string;
  knowledge: IslandKnowledge;
  notebookId?: string;
  posX: number;
  posY: number;
}

export interface IslandProgress {
  islandId: string;
  status: ProgressStatus;
  attempts: number;
  wrongCount: number;
  bookmarked: boolean;
  note: string;
  lastAnsweredAt: string | null;
}

export interface IslandWithProgress extends Island {
  progress: IslandProgress;
}

export interface IslandEdge {
  id: string;
  fromId: string;
  toId: string;
  relation: EdgeRelation;
  label: string;
}

export interface RelatedIsland {
  islandId: string;
  shortTitle: string;
  regionId: RegionId;
  relation: EdgeRelation;
  label: string;
  direction: 'outgoing' | 'incoming';
  status: ProgressStatus;
}

export interface NotebookMeta {
  id: string;
  regionId: RegionId;
  title: string;
  summary: string;
  filename: string;
  orderIndex: number;
}

export interface NotebookCell {
  cellType: 'markdown' | 'code';
  source: string;
  outputs?: string[];
}

export interface NotebookDetail extends NotebookMeta {
  cells: NotebookCell[];
  linkedIslands: Array<{
    id: string;
    shortTitle: string;
    status: ProgressStatus;
  }>;
}

export interface OverviewStats {
  totalIslands: number;
  masteredCount: number;
  needsReviewCount: number;
  unseenCount: number;
  bookmarkedCount: number;
  totalLessons: number;
  completedLessonsCount: number;
}

export interface OverviewResponse {
  regions: Region[];
  lessons: LessonWithMeta[];
  quizzes: Quiz[];
  islands: IslandWithProgress[];
  edges: IslandEdge[];
  notebooks: NotebookMeta[];
  stats: OverviewStats;
}

export interface IslandDetailResponse {
  island: Island;
  progress: IslandProgress;
  relatedIslands: RelatedIsland[];
  notebook: NotebookMeta | null;
  lesson: { id: string; title: string } | null;
}

export interface AnswerResponse {
  isCorrect: boolean;
  correctOptionId: string;
  selectedFeedback: string;
  knowledge: IslandKnowledge;
  progress: IslandProgress;
  relatedIslands: RelatedIsland[];
}

export interface GraphResponse {
  regions: Region[];
  nodes: IslandWithProgress[];
  edges: IslandEdge[];
}

export interface NextPracticeRequest {
  mode: 'random' | 'graph' | 'review';
  currentIslandId?: string;
  excludeIds?: string[];
  regionId?: RegionId;
  unmasteredOnly?: boolean;
}

export interface NextPracticeResponse {
  islandId: string | null;
  reason: string;
}
