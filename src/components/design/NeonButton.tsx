import { motion, HTMLMotionProps } from 'framer-motion'
import { cn } from '../../lib/utils'

interface NeonButtonProps extends HTMLMotionProps<"button"> {
    children?: React.ReactNode
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
    size?: 'sm' | 'md' | 'lg'
    isLoading?: boolean
}

export function NeonButton({
    children,
    className,
    variant = 'primary',
    size = 'md',
    isLoading,
    ...props
}: NeonButtonProps) {

    const variants = {
        primary: "bg-cyan-500/10 border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/20 hover:shadow-[0_0_20px_-5px_rgba(6,182,212,0.4)]",
        secondary: "bg-purple-500/10 border-purple-500/50 text-purple-400 hover:bg-purple-500/20 hover:shadow-[0_0_20px_-5px_rgba(168,85,247,0.4)]",
        danger: "bg-red-500/10 border-red-500/50 text-red-400 hover:bg-red-500/20 hover:shadow-[0_0_20px_-5px_rgba(239,68,68,0.4)]",
        ghost: "bg-transparent border-transparent text-white/60 hover:text-white hover:bg-white/5",
    }

    const sizes = {
        sm: "px-3 py-1.5 text-sm",
        md: "px-5 py-2.5",
        lg: "px-8 py-4 text-lg font-semibold",
    }

    return (
        <motion.button
            whileTap={{ scale: 0.98 }}
            className={cn(
                "relative flex items-center justify-center rounded-xl border transition-all duration-300 outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black focus:ring-cyan-500/50",
                variants[variant],
                sizes[size],
                isLoading && "opacity-70 cursor-wait",
                className
            )}
            disabled={isLoading || props.disabled}
            {...props}
        >
            {/* Inner glow line */}
            <div className="absolute inset-[1px] rounded-[10px] bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />

            {isLoading ? (
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-current border-t-transparent" />
            ) : (
                children
            )}
        </motion.button>
    )
}
