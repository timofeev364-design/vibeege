import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

const symbols = [
    { char: '∫', size: 40 },
    { char: '∑', size: 35 },
    { char: 'π', size: 30 },
    { char: '√', size: 38 },
    { char: '∞', size: 45 },
    { char: '∆', size: 25 },
    { char: 'f(x)', size: 20 },
    { char: 'e', size: 28 },
]

export function FloatingSymbols() {
    const [elements, setElements] = useState<any[]>([])

    useEffect(() => {
        // Generate random positions
        setElements(symbols.map((s, i) => ({
            ...s,
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            duration: 15 + Math.random() * 20
        })))
    }, [])

    return (
        <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none opacity-10">
            {elements.map((el) => (
                <motion.div
                    key={el.id}
                    className="absolute font-serif italic text-slate-900"
                    style={{
                        fontSize: el.size,
                        left: `${el.x}%`,
                        top: `${el.y}%`
                    }}
                    animate={{
                        y: [0, -50, 0],
                        rotate: [0, 10, -10, 0],
                        opacity: [0.3, 0.6, 0.3]
                    }}
                    transition={{
                        duration: el.duration,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                >
                    {el.char}
                </motion.div>
            ))}

            {/* Geometric background patterns */}
            <svg className="absolute inset-0 w-full h-full opacity-[0.03]">
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
                </pattern>
                <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
        </div>
    )
}
