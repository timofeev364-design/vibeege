import React from 'react'
import { useGame } from '../context/GameContext'
import DOMPurify from 'dompurify'

type Props = {
    assetKey: string
    className?: string
}

export function TaskMedia({ assetKey, className }: Props) {
    const { db } = useGame()

    // Support "svg:key" format from the prompt, though our DB currently uses raw keys.
    // Let's handle both just in case.
    const cleanKey = assetKey.replace('svg:', '')
    const svgContent = db.assets?.[cleanKey]

    if (!svgContent) {
        return null // Fail silently or show a placeholder? prefer silent for strictly decorative, but these are task assets.
    }

    const sanitizedSvg = DOMPurify.sanitize(svgContent, {
        USE_PROFILES: { svg: true, svgFilters: true }
    })

    return (
        <div className={`task-media-container rounded-2xl border border-white/10 bg-white/5 p-4 flex justify-center items-center overflow-hidden ${className || ''}`}>
            <div
                className="w-full h-auto max-w-full"
                dangerouslySetInnerHTML={{ __html: sanitizedSvg }}
            />
        </div>
    )
}
