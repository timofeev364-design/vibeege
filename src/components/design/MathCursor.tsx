import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export function MathCursor() {
    const cursorX = useMotionValue(-100)
    const cursorY = useMotionValue(-100)

    const springConfig = { damping: 25, stiffness: 700 }
    const x = useSpring(cursorX, springConfig)
    const y = useSpring(cursorY, springConfig)

    const [isHovering, setIsHovering] = useState(false)

    useEffect(() => {
        const moveCursor = (e: MouseEvent) => {
            cursorX.set(e.clientX)
            cursorY.set(e.clientY)
        }

        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement
            if (target.tagName === 'BUTTON' || target.tagName === 'A' || target.closest('button') || target.closest('a')) {
                setIsHovering(true)
            } else {
                setIsHovering(false)
            }
        }

        window.addEventListener('mousemove', moveCursor)
        window.addEventListener('mouseover', handleMouseOver)

        return () => {
            window.removeEventListener('mousemove', moveCursor)
            window.removeEventListener('mouseover', handleMouseOver)
        }
    }, [cursorX, cursorY])

    return (
        <div id="cursor-root">
            <motion.div
                className="fixed top-0 left-0 pointer-events-none z-50 flex items-center justify-center"
                style={{ x, y }}
            >
                {/* Axis Crosshair */}
                <div className="relative">
                    <motion.div
                        animate={{
                            scale: isHovering ? 1.5 : 1,
                            rotate: isHovering ? 45 : 0
                        }}
                        className="w-4 h-4"
                    >
                        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-slate-800 transform -translate-y-1/2" />
                        <div className="absolute left-1/2 top-0 h-full w-[1px] bg-slate-800 transform -translate-x-1/2" />
                    </motion.div>

                    {/* Coordinate values (Decoration) */}
                    <motion.div
                        className="absolute top-2 left-2 text-[8px] font-mono text-slate-500 opacity-60"
                        animate={{ opacity: isHovering ? 0 : 1 }}
                    >
                        (x,y)
                    </motion.div>
                </div>
            </motion.div>
        </div>
    )
}
