import React, { useMemo } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkMath from 'remark-math'
import remarkGfm from 'remark-gfm'
import rehypeKatex from 'rehype-katex'
import 'katex/dist/katex.min.css'

interface MathTextProps {
    text: string
    className?: string
}

export const MathText = React.memo(({ text, className }: MathTextProps) => {
    // Preprocessing to support \(...\) and \[...\] along with standard $...$
    const processedText = useMemo(() => {
        if (!text) return ''
        return text
            .replace(/\\\((.*?)\\\)/g, '$$$1$$') // \( ... \) -> $ ... $
            .replace(/\\\[(.*?)\\\]/g, '$$$$$1$$$$') // \[ ... \] -> $$ ... $$
    }, [text])

    return (
        <div className={`markdown-body text-slate-900 dark:text-slate-100 leading-relaxed space-y-4 ${className || ''}`}>
            <ReactMarkdown
                remarkPlugins={[remarkMath, remarkGfm]}
                rehypePlugins={[[rehypeKatex, { throwOnError: false }]]}
                components={{
                    p: ({ children }) => <p className="mb-2">{children}</p>,
                    a: ({ href, children }) => <a href={href} className="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer">{children}</a>,
                    ul: ({ children }) => <ul className="list-disc pl-5 mb-4 space-y-1">{children}</ul>,
                    ol: ({ children }) => <ol className="list-decimal pl-5 mb-4 space-y-1">{children}</ol>,
                    blockquote: ({ children }) => <blockquote className="border-l-4 border-slate-300 pl-4 italic text-slate-600 dark:text-slate-400 my-4">{children}</blockquote>,
                    code: ({ children }) => <code className="bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded text-sm font-mono text-pink-500">{children}</code>
                }}
            >
                {processedText}
            </ReactMarkdown>
        </div>
    )
})
