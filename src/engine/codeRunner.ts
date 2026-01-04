import type { Task } from '../core/types'

export type RunResult = { ok: boolean; details: string }

export function runCodeTask(
  task: Task,
  source: string,
  opts?: { includeHidden?: boolean }
): RunResult {
  try {
    const wrapped = `"use strict";\n${source}\n; return (typeof solve === "function") ? solve : null;`
    const factory = new Function(wrapped)
    const solveFn = factory() as ((input: string) => unknown) | null

    if (typeof solveFn !== 'function') {
      return { ok: false, details: 'Не найдена функция solve(input). Проверь, что она объявлена в коде.' }
    }

    const sample = task.tests ?? []
    const hidden = opts?.includeHidden ? task.hiddenTests ?? [] : []
    const all = [...sample, ...hidden]

    let allOk = true
    const lines: string[] = []

    for (let i = 0; i < all.length; i++) {
      const { input, output } = all[i]
      const tag = i < sample.length ? 'SAMPLE' : 'HIDDEN'

      let got = ''
      try {
        const res = solveFn(input)
        got = String(res ?? '')
        if (!got.endsWith('\n')) got += '\n'
      } catch (err) {
        allOk = false
        lines.push(`[${tag}] Тест #${i + 1}: Runtime Error\n${String(err)}`)
        break
      }

      const ok = got === output
      if (!ok) allOk = false

      lines.push(
        `[${tag}] Тест #${i + 1}: ${ok ? 'OK' : 'FAIL'}\ninput:\n${input}\nexpected:\n${output}\ngot:\n${got}`
      )

      if (!ok) break
    }

    return { ok: allOk, details: lines.join('\n\n---\n\n') }
  } catch (err) {
    return { ok: false, details: 'Ошибка компиляции/парсинга:\n' + String(err) }
  }
}
