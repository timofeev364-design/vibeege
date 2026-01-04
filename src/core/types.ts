export type Track = 'exam' | 'olymp'
export type TaskType = 'short' | 'code_js'

export type AnswerKey =
  | { kind: 'number'; value: number; tol?: number }
  | { kind: 'string'; value: string }
  | { kind: 'set'; values: string[] }

export type Task = {

  hiddenTests?: { input: string; output: string }[]

  id: string
  track: Track
  subjectId: string
  topic: string
  difficulty: 1 | 2 | 3 | 4 | 5
  points: number
  type: TaskType
  statement: string
  answerKey?: AnswerKey
  hints?: string[]
  solutionNote?: string
  codeTemplate?: string
  tests?: { input: string; output: string }[]
  image?: string
}

export type TaskSet = { id: string; name: string; tasks: Task[] }
export type Subject = { id: string; name: string; track: Track; sets: TaskSet[] }
export type TaskDB = { version: number; subjects: Subject[]; assets?: Record<string, string> }


export type Mode = 'training' | 'strict' | 'contest'

export type Attempt = {


  taskId: string
  startedAt: number | null
  answeredAt: number | null
  answer: string
  isCorrect: boolean | null
  pointsAwarded: number
  hintsUsed: number
  hintLevelMax: number
  timeSec: number
  runs: number
  penalty: number
  extra: Record<string, unknown>
}

export type Session = {
  track: Track | 'mixed'
  subjectId: string
  setId: string
  mode: Mode
  timeLimitSec: number
  tasks: Task[]
  attempts: Attempt[]
  taskIdx: number
  startedAt: number
  finishedAt: number | null
  score: number
}
