import { Outlet, useLocation, Link } from 'react-router-dom'
import { FallingBackground } from '../components/design/FallingBackground'
import { MathCursor } from '../components/design/MathCursor'
import { ThemeToggle } from '../components/design/ThemeToggle'
import { ThemeProvider } from '../context/ThemeContext'
import { LayoutDashboard, BrainCircuit, BookOpen, Settings, Zap } from 'lucide-react'
import { cn } from '../lib/utils'

export default function AppLayout() {
    return (
        <ThemeProvider>
            <AppLayoutContent />
        </ThemeProvider>
    )
}

function AppLayoutContent() {
    const location = useLocation()

    const navItems = [
        { icon: LayoutDashboard, label: 'Главная', path: '/' },
        { icon: Zap, label: 'Тренировка', path: '/train' },
        { icon: BookOpen, label: 'Библиотека', path: '/library' },
        { icon: Settings, label: 'Настройки', path: '/settings' },
    ]

    return (
        <div className="min-h-screen font-sans text-slate-800 dark:text-slate-200 selection:bg-blue-100 dark:selection:bg-blue-900 transition-colors duration-300">
            <MathCursor />
            <FallingBackground />

            <div className="flex h-screen overflow-hidden">
                {/* Sidebar */}
                <aside className="w-20 lg:w-64 border-r border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md flex flex-col z-20 transition-all duration-300">
                    <div className="h-16 flex items-center justify-center lg:justify-start lg:px-6 border-b border-slate-100 dark:border-slate-800">
                        <div className="bg-blue-500 p-1.5 rounded-lg">
                            <BrainCircuit className="w-6 h-6 text-white" />
                        </div>
                        <span className="hidden lg:block ml-3 font-bold text-xl tracking-tight text-slate-900 dark:text-white">
                            Vibe.Math
                        </span>
                    </div>

                    <nav className="flex-1 py-6 space-y-2 px-3">
                        {navItems.map((item) => {
                            const active = location.pathname === item.path
                            return (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    className={cn(
                                        "flex items-center px-3 py-3 rounded-lg transition-all group",
                                        active
                                            ? "bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 font-medium"
                                            : "hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                                    )}
                                >
                                    <item.icon className={cn("w-5 h-5", active ? "text-blue-600 dark:text-blue-400" : "text-slate-400 dark:text-slate-500 group-hover:text-slate-600 dark:group-hover:text-slate-300")} />
                                    <span className="hidden lg:block ml-3">
                                        {item.label}
                                    </span>
                                    {active && (
                                        <div className="absolute left-0 w-1 h-6 bg-blue-600 dark:bg-blue-400 rounded-r-full" />
                                    )}
                                </Link>
                            )
                        })}
                    </nav>

                    {/* Theme Toggle Area */}
                    <div className="px-4 py-2 flex lg:justify-start justify-center">
                        <ThemeToggle />
                    </div>

                    <div className="p-4 border-t border-slate-100 dark:border-slate-800">
                        <div className="hidden lg:block">
                            <div className="flex items-center gap-3 p-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
                                <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-600 flex items-center justify-center text-xs font-bold text-slate-600 dark:text-slate-300">
                                    S
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="text-sm font-medium text-slate-900 dark:text-slate-200 truncate">Student</div>
                                    <div className="text-xs text-slate-500 dark:text-slate-400">Free Plan</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-1 overflow-y-auto relative z-10 scrollbar-thin scrollbar-thumb-slate-200 dark:scrollbar-thumb-slate-700 scrollbar-track-transparent">
                    <Outlet />
                </main>
            </div>
        </div>
    )
}
