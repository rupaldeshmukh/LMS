export type ThemeMode = 'light' | 'slate' | 'oled';

export interface CourseModule {
  id: string;
  title: string;
  description: string;
  shortDescription?: string;
  icon: string;
  order: number;
  difficulty?: 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedMinutes: number;
  category: string;
  lessons: Lesson[];
  quizzes: QuizQuestion[];
  flashcards: Flashcard[];
  dragDropChallenges: DragDropChallenge[];
  cheatsheet?: PrintableCheatsheet;
}

export interface Lesson {
  id: string;
  moduleId: string;
  title: string;
  summary: string;
  order: number;
  beginnerAnalogy: string;
  memoryTrick: string;
  blackAndWhiteDiagramSvg: string;
  starterCode: string;
  explanationSteps?: string[];
  contentMarkdown?: string;
  behindTheScenesExplanation?: string;
  simpleViewExplanation?: string;
  advancedViewExplanation?: string;
  steps?: LessonStep[];
  learningGuide?: LearningGuide;
}

export interface LearningGuide {
  objectives: string[];
  prerequisites: string[];
  vocabulary: { term: string; meaning: string }[];
  sections: { title: string; paragraphs: string[] }[];
  expectedOutput: string;
  practice: { task: string; hint: string; solution: string };
  commonMistakes: string[];
  runMode: 'studio' | 'local-project';
  codeLanguage: string;
  setupInstructions: string[];
  sources: { title: string; chapter: string; pdfPages: string; url?: string }[];
}

export interface LessonStep {
  stepNumber: number;
  title: string;
  description: string;
  codeSnippet: string;
  expectedOutput: string;
  whatHappensUnderTheHood: string;
}

export interface QuizQuestion {
  id: string;
  moduleId?: string;
  question?: string;
  questionText?: string;
  codeSnippet?: string;
  options: string[];
  correctAnswerIndex?: number;
  correctOptionIndex?: number;
  explanation: string;
  questionType?: 'MultipleChoice' | 'OutputPrediction' | 'TrueFalse';
  xpReward?: number;
}

export interface Flashcard {
  id: string;
  moduleId?: string;
  front?: string;
  back?: string;
  term?: string;
  definition?: string;
  memoryTrick?: string;
  category: string;
  codeExample?: string;
  simpleMetaphor?: string;
}

export interface DragDropChallenge {
  id: string;
  moduleId?: string;
  title: string;
  description: string;
  targetSnippet?: string;
  availableBlocks?: CodeBlockItem[];
  scrambledBlocks?: DraggableCodeBlock[];
  correctOrderIds?: string[];
  expectedOutput?: string;
  assembledCodeTemplate?: string;
  hint: string;
  xpReward?: number;
}

export interface CodeBlockItem {
  id: string;
  content: string;
  correctOrder: number;
}

export interface DraggableCodeBlock {
  id: string;
  text: string;
  indentLevel?: number;
  roleTag?: string;
}

export interface PrintableCheatsheet {
  moduleId: string;
  title: string;
  summary?: string;
  coreTakeaways?: string;
  keyConcepts?: string[];
  codeSnippets?: string[];
  syntaxRules?: SyntaxRule[];
  diagrams?: DiagramSchematic[];
  mnemonics?: string[];
}

export interface SyntaxRule {
  concept: string;
  syntax: string;
  rule: string;
  commonPitfall: string;
}

export interface DiagramSchematic {
  title: string;
  description: string;
  svgContent?: string;
  asciiArt?: string;
}

export interface Diagnostic {
  id: string;
  message: string;
  severity: 'Info' | 'Warning' | 'Error';
  line: number;
  column: number;
  endLine: number;
  endColumn: number;
}

export interface ExecutionResult {
  success: boolean;
  stdout: string;
  stderr: string;
  executionTimeMs: number;
  memoryAllocatedBytes: number;
  diagnostics: Diagnostic[];
  analysis?: CodeAnalysisResult;
}

export interface CodeAnalysisResult {
  tokens: TokenDto[];
  astRoot?: AstNodeDto;
  ilInstructions: IlInstructionDto[];
  memorySimulation: MemorySimulationDto;
  pipelineSteps: CompilerPipelineStepDto[];
  metaphorSummary: MetaphorSummaryDto;
}

export interface TokenDto {
  kind: string;
  text: string;
  line: number;
  column: number;
  category: 'Keyword' | 'Identifier' | 'Literal' | 'Punctuation' | 'Operator' | 'Symbol';
  description: string;
}

export interface AstNodeDto {
  kind: string;
  type: string;
  text: string;
  startLine: number;
  startCol: number;
  endLine: number;
  endCol: number;
  simpleExplanation: string;
  children: AstNodeDto[];
}

export interface IlInstructionDto {
  offset: string;
  opCode: string;
  operand?: string;
  technicalExplanation: string;
  simpleAnalogy: string;
  stackEffect: string;
}

export interface MemorySimulationDto {
  stackFrames: StackFrameDto[];
  heapObjects: HeapObjectDto[];
  gcState: GcSimulationDto;
  currentStep: ExecutionFlowStepDto;
  executionSteps: ExecutionFlowStepDto[];
}

export interface StackFrameDto {
  frameId: string;
  methodName: string;
  lineNumber: number;
  variables: MemoryVariableDto[];
  simpleMetaphor: string;
}

export interface MemoryVariableDto {
  name: string;
  type: string;
  value: string;
  isReferenceType: boolean;
  targetHeapAddress?: string;
  sizeBytes: number;
  memoryLocation: string;
  simpleMetaphor: string;
}

export interface HeapObjectDto {
  address: string;
  typeName: string;
  sizeBytes: number;
  generation: number;
  isReachable: boolean;
  gcRootSource: string;
  fields: Record<string, string>;
  simpleMetaphor: string;
}

export interface GcSimulationDto {
  gen0Count: number;
  gen1Count: number;
  gen2Count: number;
  totalAllocatedBytes: number;
  nextAction: string;
  simpleAnalogy: string;
}

export interface ExecutionFlowStepDto {
  stepIndex: number;
  lineNumber: number;
  codeSnippet: string;
  actionDescription: string;
  simpleViewDescription: string;
  advancedViewDescription: string;
  changedVariables: string[];
}

export interface CompilerPipelineStepDto {
  stageName: string;
  toolName: string;
  status: 'Success' | 'Warning' | 'Error';
  summary: string;
  simpleMetaphor: string;
  advancedTechnicalDetail: string;
  highlights: string[];
}

export interface MetaphorSummaryDto {
  stackMetaphor: string;
  heapMetaphor: string;
  gcMetaphor: string;
  jitMetaphor: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: string;
  totalXp: number;
  currentStreak: number;
  bestStreak: number;
  completedLessonIds: string[];
  completedQuizIds: string[];
  completedChallengeIds: string[];
  bookmarkedLessonIds: string[];
  badges: Badge[];
  joinedDate: string;
  lastActiveDate: string;
  milestones: StudentMilestones;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: string;
  xpReward: number;
  isUnlocked: boolean;
  unlockedAt?: string;
  criteria: string;
}

export interface StudentMilestones {
  syntaxMasteryPercentage: number;
  memoryManagementPercentage: number;
  oopProficiencyPercentage: number;
  concurrencyProficiencyPercentage: number;
  runtimeArchitecturePercentage: number;
  totalCodeRuns: number;
  totalChallengesSolved: number;
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  name: string;
  avatar: string;
  title: string;
  totalXp: number;
  lessonsCompleted: number;
  badgesCount: number;
  streakDays: number;
  isCurrentUser?: boolean;
}

export interface StudentPersona {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar: string;
  totalXp: number;
  streakDays: number;
  bio: string;
}
