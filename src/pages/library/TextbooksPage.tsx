import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { CleanCard } from '../../components/design/CleanCard'
import { MinimalButton } from '../../components/design/MinimalButton'
import { textbooksDB, TextbookLevel, TextbookType } from '../../data/textbooksDB'
import { getFavoriteTextbooks, toggleFavoriteTextbook } from '../../core/progress'
import { ArrowLeft, Search, Heart, FileText, Video, ExternalLink, Filter } from 'lucide-react'
import { cn } from '../../lib/utils'

export default function TextbooksPage() {
    const navigate = useNavigate()
    const [search, setSearch] = useState('')
    const [levelFilter, setLevelFilter] = useState<TextbookLevel | 'all'>('all')
    const [typeFilter, setTypeFilter] = useState<TextbookType | 'all'>('all')
    const [favorites, setFavorites] = useState<string[]>(getFavoriteTextbooks())
    const [showFavoritesOnly, setShowFavoritesOnly] = useState(false)

    const toggleFav = (e: React.MouseEvent, id: string) => {
        e.stopPropagation()
        const newFavs = toggleFavoriteTextbook(id)
        setFavorites(newFavs)
    }

    const filtered = useMemo(() => {
        return textbooksDB.filter(item => {
            const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase()) ||
                item.description.toLowerCase().includes(search.toLowerCase()) ||
                item.tags.some(t => t.toLowerCase().includes(search.toLowerCase()))

            const matchesLevel = levelFilter === 'all' || item.level === levelFilter
            const matchesType = typeFilter === 'all' || item.type === typeFilter
            const matchesFav = !showFavoritesOnly || favorites.includes(item.id)

            return matchesSearch && matchesLevel && matchesType && matchesFav
        })
    }, [search, levelFilter, typeFilter, showFavoritesOnly, favorites])

    return (
        <div className="p-6 lg:p-12 max-w-7xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col gap-6">
                <div className="flex items-center gap-4">
                    <MinimalButton variant="ghost" onClick={() => navigate('/library')}>
                        <ArrowLeft className="w-4 h-4 mr-2" /> Назад
                    </MinimalButton>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Учебники и материалы</h1>
                </div>

                {/* Filters Toolbar */}
                <div className="flex flex-col lg:flex-row gap-4 p-4 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            placeholder="Поиск по названию, тегам..."
                            className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border-none outline-none focus:ring-2 focus:ring-blue-500/20 text-slate-900 dark:text-white"
                        />
                    </div>

                    <div className="flex gap-2 overflow-x-auto pb-1 lg:pb-0 scrollbar-hide">
                        <select
                            value={levelFilter}
                            onChange={e => setLevelFilter(e.target.value as any)}
                            className="bg-slate-50 dark:bg-slate-800 border-none rounded-xl px-4 py-2 text-sm font-medium outline-none cursor-pointer"
                        >
                            <option value="all">Любой уровень</option>
                            <option value="newbie">Новичок</option>
                            <option value="mid">Средний</option>
                            <option value="pro">Профи</option>
                        </select>

                        <select
                            value={typeFilter}
                            onChange={e => setTypeFilter(e.target.value as any)}
                            className="bg-slate-50 dark:bg-slate-800 border-none rounded-xl px-4 py-2 text-sm font-medium outline-none cursor-pointer"
                        >
                            <option value="all">Все форматы</option>
                            <option value="video">Видео</option>
                            <option value="article">Статья</option>
                            <option value="pdf">PDF</option>
                        </select>

                        <MinimalButton
                            variant={showFavoritesOnly ? "primary" : "ghost"}
                            onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
                            className="whitespace-nowrap"
                        >
                            <Heart className={cn("w-4 h-4 mr-2", showFavoritesOnly && "fill-current")} />
                            Избранное
                        </MinimalButton>
                    </div>
                </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map(item => (
                    <CleanCard key={item.id} className="group p-6 flex flex-col h-full border-slate-100 dark:border-slate-800 hover:shadow-lg transition-all">
                        <div className="flex justify-between items-start mb-4">
                            <div className={cn(
                                "w-10 h-10 rounded-lg flex items-center justify-center",
                                item.type === 'video' && "bg-red-100 text-red-500 dark:bg-red-900/30",
                                item.type === 'pdf' && "bg-orange-100 text-orange-500 dark:bg-orange-900/30",
                                item.type === 'article' && "bg-blue-100 text-blue-500 dark:bg-blue-900/30"
                            )}>
                                {item.type === 'video' && <Video className="w-5 h-5" />}
                                {item.type === 'pdf' && <FileText className="w-5 h-5" />}
                                {item.type === 'article' && <FileText className="w-5 h-5" />}
                            </div>
                            <button
                                onClick={(e) => toggleFav(e, item.id)}
                                className="text-slate-300 hover:text-red-500 hover:scale-110 transition-all p-2 -mr-2 -mt-2"
                            >
                                <Heart className={cn("w-5 h-5", favorites.includes(item.id) && "fill-red-500 text-red-500")} />
                            </button>
                        </div>

                        <div className="mb-4 flex-1">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 leading-tight group-hover:text-blue-500 transition-colors">
                                {item.title}
                            </h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-3 mb-3">
                                {item.description}
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {item.tags.map(tag => (
                                    <span key={tag} className="text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-500">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100 dark:border-slate-800">
                            <span className={cn(
                                "text-xs font-bold px-2 py-1 rounded",
                                item.level === 'newbie' && "bg-green-100 text-green-600 dark:bg-green-900/30",
                                item.level === 'mid' && "bg-amber-100 text-amber-600 dark:bg-amber-900/30",
                                item.level === 'pro' && "bg-purple-100 text-purple-600 dark:bg-purple-900/30",
                            )}>
                                {item.level.toUpperCase()}
                            </span>

                            <MinimalButton size="sm" onClick={() => window.open(item.url, '_blank')}>
                                Открыть <ExternalLink className="w-3 h-3 ml-2" />
                            </MinimalButton>
                        </div>
                    </CleanCard>
                ))}
            </div>

            {filtered.length === 0 && (
                <div className="text-center py-12 text-slate-400">
                    <p>Ничего не найдено по вашему запросу.</p>
                    <MinimalButton variant="ghost" className="mt-4" onClick={() => { setSearch(''); setLevelFilter('all'); setTypeFilter('all') }}>
                        Сбросить фильтры
                    </MinimalButton>
                </div>
            )}
        </div>
    )
}
