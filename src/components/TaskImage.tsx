import React from 'react'
import { useGame } from '../context/GameContext'

type Props = {
    assetKey: string
    className?: string
}

export function TaskImage({ assetKey, className }: Props) {
    const { db } = useGame()
    const svgContent = db.assets?.[assetKey]

    if (!svgContent) {
        return <div className="text-red-500 text-xs text-center border p-2">Image not found: {assetKey}</div>
    }

    // Basic sanitization/rendering. We assume internal DB assets are safe.
    // Using dangerouslySetInnerHTML nicely wraps the SVG string.
    return (
        <div
            className={`inline-block ${className || ''}`}
            dangerouslySetInnerHTML={{ __html: svgContent }}
        />
    )
}
