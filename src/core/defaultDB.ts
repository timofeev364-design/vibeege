import type { TaskDB, Task, TaskSet, AnswerKey } from './types'
import egeData from '../data/ege_math_profile_variants_20.json'

// Helper to parse answer
function parseAnswer(ans: string): AnswerKey {
  // Handle fractions like "2/8"
  if (ans.includes('/')) {
    const [n, d] = ans.split('/').map(Number)
    if (!isNaN(n) && !isNaN(d) && d !== 0) {
      return { kind: 'number', value: n / d, tol: 1e-6 }
    }
  }

  // Handle simple numbers (replace comma with dot just in case)
  const clean = ans.replace(',', '.')
  const val = parseFloat(clean)
  if (!isNaN(val)) {
    return { kind: 'number', value: val, tol: 1e-6 }
  }

  // Fallback to exact string match
  return { kind: 'string', value: ans.trim() }
}

// Transform JSON tasks to our Task type
const transformTasks = (jsonTasks: any[]): Task[] => {
  return jsonTasks.map((t: any) => ({
    id: t.id,
    track: 'exam',
    subjectId: 'math_profile',
    topic: t.topic || 'Без темы',
    difficulty: t.type >= 12 ? 4 : (t.type >= 6 ? 3 : 2), // Rough heuristic
    points: 1, // Short answers usually 1 point
    type: 'short',
    statement: t.text,
    answerKey: parseAnswer(t.answer),
    image: t.image || undefined,
    hints: [],
    solutionNote: t.solution || undefined
  }))
}

// Convert variants to TaskSets
const variantSets: TaskSet[] = egeData.variants.map((v: any) => ({
  id: v.id,
  name: v.title,
  tasks: transformTasks(v.tasks)
}))


export const defaultDB: TaskDB = {
  version: 2,
  assets: egeData.assets, // Inject SVGs
  subjects: [
    {
      id: 'math_profile',
      name: 'Математика (профиль)',
      track: 'exam',
      sets: [
        ...variantSets, // The 20 new variants
        // Keeping the old demo set for reference if needed, or we can drop it. 
        // Let's drop it to keep it clean as per user request to "connect base".
      ]
    },
    {
      // Keep Olympics track as placeholder
      id: 'inf_olymp',
      name: 'Информатика (Олимпиады)',
      track: 'olymp',
      sets: []
    }
  ]
}
