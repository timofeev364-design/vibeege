import { motion, HTMLMotionProps } from 'framer-motion'
import { cn } from '../../lib/utils'

interface MinimalButtonProps extends HTMLMotionProps<"button"> {
    children?: React.ReactNode
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
    size?: 'sm' | 'md' | 'lg'
    isLoading?: boolean
}

export function MinimalButton({
    children,
    className,
    variant = 'primary',
    size = 'md',
    isLoading,
    ...props
}: MinimalButtonProps) {

    const variants = {
        primary: "bg-blue-600 text-white hover:bg-blue-700 shadow-sm",
        secondary: "bg-emerald-500 text-white hover:bg-emerald-600 shadow-sm",
        danger: "bg-red-500 text-white hover:bg-red-600 shadow-sm",
        ghost: "bg-transparent text-slate-600 hover:bg-slate-100",
    }

    const sizes = {
        sm: "px-3 py-1.5 text-sm",
        md: "px-5 py-2.5",
        lg: "px-8 py-3 text-lg font-medium",
    }

    return (
        <motion.button
            whileTap={{ scale: 0.98 }}
            className={cn(
                "flex items-center justify-center rounded-lg font-medium transition-colors outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500",
                variants[variant],
                sizes[size],
                isLoading && "opacity-70 cursor-wait",
                className
            )}
            disabled={isLoading || props.disabled}
            {...props}
        >
            {isLoading ? (
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white mr-2" />
            ) : null}
            {children}
        </motion.button>
    )
}
