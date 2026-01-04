declare module 'react-katex' {
    export const InlineMath: React.FC<{ children?: string; math?: string; className?: string }>
    export const BlockMath: React.FC<{ children?: string; math?: string; className?: string }>
}
