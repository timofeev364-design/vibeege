import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

const symbols = [
    '∫', '∑', 'π', '√', '∞', '∆', 'f(x)', 'e', 'dy/dx', 'sin', 'cos', 'tan',
    '📚', '📐', '✏️', '📊' // Added books, rulers, etc.
]

export function FallingBackground() {
    const [elements, setElements] = useState<any[]>([])

    useEffect(() => {
        // Generate items
        const count = 30
        const newElements = Array.from({ length: count }).map((_, i) => ({
            id: i,
            char: symbols[Math.floor(Math.random() * symbols.length)],
            x: Math.random() * 100, // random horizontal position
            delay: Math.random() * 20, // random start delay
            duration: 15 + Math.random() * 20, // random fall duration (slow)
            size: 20 + Math.random() * 30, // random size
        }))
        setElements(newElements)
    }, [])

    return (
        <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none opacity-10 dark:opacity-20">
            {elements.map((el) => (
                <motion.div
                    key={el.id}
                    className="absolute font-serif italic text-slate-900 dark:text-white"
                    initial={{ y: -100, rotate: 0, opacity: 0 }}
                    animate={{
                        y: ['0vh', '110vh'],
                        rotate: [0, 360],
                        opacity: [0, 0.5, 0] // Fade in -> Fade out
                    }}
                    transition={{
                        duration: el.duration,
                        repeat: Infinity,
                        delay: el.delay,
                        ease: "linear"
                    }}
                    style={{
                        fontSize: el.size,
                        left: `${el.x}%`,
                    }}
                >
                    {el.char}
                </motion.div>
            ))}

            {/* Grid Pattern (Optional, subtle) */}
            <svg className="absolute inset-0 w-full h-full opacity-[0.02] dark:opacity-[0.05]">
                <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
                    <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="1" />
                </pattern>
                <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
        </div>
    )
}
