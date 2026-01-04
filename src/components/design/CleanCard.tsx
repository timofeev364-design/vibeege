import { motion, HTMLMotionProps } from 'framer-motion'
import { cn } from '../../lib/utils'

interface CleanCardProps extends HTMLMotionProps<"div"> {
    children: React.ReactNode
    className?: string
    hoverEffect?: boolean // Keeping the prop for compatibility, even if used differently
}

export function CleanCard({ children, className, hoverEffect = true, ...props }: CleanCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn(
                "relative bg-white rounded-2xl border border-slate-200 shadow-sm transition-all duration-300",
                hoverEffect && "hover:shadow-md hover:-translate-y-1 hover:border-blue-200",
                className
            )}
            {...props}
        >
            {children}
        </motion.div>
    )
}
