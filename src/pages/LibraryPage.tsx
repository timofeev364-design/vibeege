import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MinimalButton } from '../components/design/MinimalButton'
import { CleanCard } from '../components/design/CleanCard'
import { Calculator, BookOpen, ArrowRight, BrainCircuit, Search } from 'lucide-react'

export default function LibraryPage() {
    const navigate = useNavigate()

    return (
        <div className="p-6 lg:p-12 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
            <div className="space-y-4">
                <h1 className="text-4xl font-black text-slate-900 dark:text-white uppercase tracking-tight">
                    Библиотека знаний
                </h1>
                <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl text-balance">
                    Вся теория, формулы и материалы в одном месте.
                    Используй поиск или выбирай категорию.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Formulas Card */}
                <div
                    onClick={() => navigate('/library/formulas')}
                    className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white p-8 cursor-pointer shadow-xl transition-all hover:scale-[1.02] hover:shadow-2xl"
                >
                    <div className="relative z-10 space-y-4">
                        <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
                            <Calculator className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold mb-1">Формулы по номерам</h3>
                            <p className="text-blue-100 font-medium">Справочник 1-19 задание</p>
                        </div>
                        <div className="pt-4 flex items-center gap-2 text-sm font-bold opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                            Открыть справочник <ArrowRight className="w-4 h-4 ml-1" />
                        </div>
                    </div>
                    {/* Decor */}
                    <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-all" />
                    <Calculator className="absolute -right-4 -bottom-4 w-48 h-48 text-white/5 rotate-[-15deg] group-hover:rotate-0 transition-all duration-500" />
                </div>

                {/* Textbooks Card */}
                <div
                    onClick={() => navigate('/library/textbooks')}
                    className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-8 cursor-pointer shadow-xl transition-all hover:scale-[1.02] hover:shadow-2xl"
                >
                    <div className="relative z-10 space-y-4">
                        <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
                            <BookOpen className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold mb-1">Учебники и материалы</h3>
                            <p className="text-emerald-100 font-medium">Видео, статьи, шпаргалки</p>
                        </div>
                        <div className="pt-4 flex items-center gap-2 text-sm font-bold opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                            К материалам <ArrowRight className="w-4 h-4 ml-1" />
                        </div>
                    </div>
                    {/* Decor */}
                    <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-all" />
                    <BookOpen className="absolute -right-4 -bottom-4 w-48 h-48 text-white/5 rotate-[-15deg] group-hover:rotate-0 transition-all duration-500" />
                </div>
            </div>

            {/* Quick Search Placeholder - functional later */}
            <CleanCard className="p-6 flex items-center gap-4 bg-slate-50 dark:bg-slate-900/50 border-dashed border-2 text-slate-400">
                <Search className="w-5 h-5" />
                <span>Глобальный поиск по материалам (скоро)...</span>
            </CleanCard>
        </div>
    )
}
