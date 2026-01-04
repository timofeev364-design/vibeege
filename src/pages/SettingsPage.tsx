import { useState, useEffect } from 'react'
import { CleanCard } from '../components/design/CleanCard'
import { MinimalButton } from '../components/design/MinimalButton'
import { resetProgress } from '../core/progress'
import { User, Save, Trash2, Activity } from 'lucide-react'

export default function SettingsPage() {
    const [name, setName] = useState('')
    const [goal, setGoal] = useState('80')

    useEffect(() => {
        const saved = localStorage.getItem('vibe_user_settings')
        if (saved) {
            const parsed = JSON.parse(saved)
            setName(parsed.name || '')
            setGoal(parsed.goal || '80')
        }
    }, [])

    const save = () => {
        localStorage.setItem('vibe_user_settings', JSON.stringify({ name, goal }))
        alert('Настройки сохранены')
    }

    const handleReset = () => {
        if (confirm('Вы уверены? Весь прогресс будет удален.')) {
            resetProgress()
            window.location.reload()
        }
    }

    return (
        <div className="p-6 lg:p-12 max-w-4xl mx-auto space-y-8">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Настройки</h1>

            <CleanCard className="p-8 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
                <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-slate-900 dark:text-white">
                    <User className="w-5 h-5 text-blue-500" />
                    Профиль ученика
                </h2>

                <div className="space-y-4 max-w-md">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Имя / Никнейм</label>
                        <input
                            value={name} onChange={e => setName(e.target.value)}
                            className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500/20"
                            placeholder="Student"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Целевой балл (ЕГЭ)</label>
                        <input
                            type="number"
                            value={goal} onChange={e => setGoal(e.target.value)}
                            className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500/20"
                        />
                    </div>

                    <MinimalButton onClick={save} className="mt-4">
                        <Save className="w-4 h-4 mr-2" /> Сохранить
                    </MinimalButton>
                </div>
            </CleanCard>

            <CleanCard className="p-8 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
                <h2 className="text-xl font-bold mb-4 text-slate-900 dark:text-white">Диагностика</h2>
                <p className="text-slate-500 dark:text-slate-400 mb-6">
                    Пройдите вводный тест, чтобы определить свой текущий уровень и получить рекомендации по темам.
                </p>
                <MinimalButton variant="primary" onClick={() => alert('Диагностика скоро будет доступна!')}>
                    Начать диагностику
                </MinimalButton>
            </CleanCard>

            <div className="pt-8 border-t border-slate-200 dark:border-slate-800">
                <h3 className="text-lg font-bold text-red-500 mb-4">Опасная зона</h3>
                <MinimalButton variant="ghost" className="text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20" onClick={handleReset}>
                    <Trash2 className="w-4 h-4 mr-2" />
                    Сбросить весь прогресс
                </MinimalButton>
            </div>
        </div>
    )
}
