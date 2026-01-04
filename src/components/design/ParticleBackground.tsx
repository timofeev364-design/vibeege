import { motion } from 'framer-motion'

export function ParticleBackground() {
    return (
        <div className="fixed inset-0 z-[-1] overflow-hidden bg-[#0b0f19]">
            {/* Ambient Gradient Orbs */}
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3],
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-[10%] -left-[10%] w-[800px] h-[800px] rounded-full bg-indigo-600/20 blur-[100px]"
            />
            <motion.div
                animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.2, 0.4, 0.2],
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute top-[20%] -right-[10%] w-[600px] h-[600px] rounded-full bg-cyan-600/15 blur-[100px]"
            />
            <motion.div
                animate={{
                    scale: [1, 1.3, 1],
                }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                className="absolute -bottom-[20%] left-[20%] w-[900px] h-[900px] rounded-full bg-violet-900/20 blur-[120px]"
            />

            {/* Grid Overlay */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
            <div className="absolute inset-0" style={{
                backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
                backgroundSize: '100px 100px'
            }} />
        </div>
    )
}
