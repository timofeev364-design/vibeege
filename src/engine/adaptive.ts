import { Task } from '../core/types'
import { SubjectProgress } from '../core/progress'

/**
 * Selects tasks using a weighted "roulette wheel" approach.
 * Priorities:
 * 1. Weakest task numbers (low accuracy) -> Highest weight
 * 2. Unseen/Few attempts -> High weight
 * 3. Mastered tasks -> Low weight
 */
export function pickTasksAdaptive(
    allTasks: Task[],
    stats: SubjectProgress | undefined,
    count: number,
    forcedNumbers?: number[] // If provided, strictly pick only from these numbers (for "Train Weak Spots" specific action)
): Task[] {
    if (!allTasks.length) return []

    // If we have forced numbers, filter first
    let candidates = allTasks
    if (forcedNumbers && forcedNumbers.length > 0) {
        const filtered = allTasks.filter(t => {
            const num = extractTaskNumber(t.topic)
            return num && forcedNumbers.includes(num)
        })
        // If we found tasks matching the forced numbers, use them. Otherwise fallback to all.
        if (filtered.length > 0) candidates = filtered
    }

    // Assign weights to each candidate
    const weightedCandidates = candidates.map(task => {
        const num = extractTaskNumber(task.topic)
        const weight = calculateWeight(num, stats)
        return { task, weight }
    })

    // Select `count` unique tasks (or as many as possible)
    const selected: Task[] = []
    const usedIds = new Set<string>()

    for (let i = 0; i < count; i++) {
        if (selected.length >= candidates.length) break

        const next = pickOne(weightedCandidates, usedIds)
        if (next) {
            selected.push(next)
            usedIds.add(next.id)
        } else {
            break
        }
    }

    return selected
}

function calculateWeight(taskNumber: number | null, stats: SubjectProgress | undefined): number {
    if (!taskNumber || !stats || !stats.byTaskNumber) return 10 // Default weight

    const d = stats.byTaskNumber[taskNumber]
    if (!d || d.attempts === 0) return 20 // New/Unseen -> High priority (exploration)

    const acc = d.correct / d.attempts

    // Logic:
    // Acc < 30% -> Critical weak spot -> Weight 50
    // Acc < 60% -> Weak -> Weight 30
    // Acc < 80% -> Normal -> Weight 10
    // Acc > 80% -> Mastered -> Weight 2 (keep refreshing but rarely)

    if (acc < 0.3) return 50
    if (acc < 0.6) return 30
    if (acc < 0.8) return 10
    return 2
}

function pickOne(
    candidates: { task: Task; weight: number }[],
    excludeIds: Set<string>
): Task | null {
    // Filter out already used
    const pool = candidates.filter(c => !excludeIds.has(c.task.id))
    if (!pool.length) return null

    const totalWeight = pool.reduce((sum, c) => sum + c.weight, 0)
    let r = Math.random() * totalWeight

    for (const c of pool) {
        r -= c.weight
        if (r <= 0) return c.task
    }
    return pool[pool.length - 1].task // Fallback
}

function extractTaskNumber(topic: string): number | null {
    const m = topic.match(/Задание\s+(\d+)/i)
    return m ? parseInt(m[1], 10) : null
}
