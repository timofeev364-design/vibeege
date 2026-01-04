import { Moon, Sun } from 'lucide-react'
import { MinimalButton } from './MinimalButton'
import { useTheme } from '../../context/ThemeContext'

export function ThemeToggle() {
    const { theme, toggleTheme } = useTheme()

    return (
        <MinimalButton variant="ghost" size="sm" onClick={toggleTheme} className="w-10 h-10 p-0 rounded-full">
            {theme === 'light' ? <Sun className="w-5 h-5 text-amber-500" /> : <Moon className="w-5 h-5 text-blue-400" />}
        </MinimalButton>
    )
}
