import React from 'react'

export default class ErrorBoundary extends React.Component<
  { fallback?: React.ReactNode; children: React.ReactNode },
  { hasError: boolean; message: string }
> {
  state = { hasError: false, message: '' }

  static getDerivedStateFromError(err: any) {
    return { hasError: true, message: String(err?.message ?? err) }
  }

  componentDidCatch(err: any) {
    console.error('UI crashed in boundary:', err)
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="text-base font-semibold text-rose-200">Панель отчёта упала</div>
            <div className="mt-2 text-sm text-white/70">Основной интерфейс работает.</div>
            <pre className="mt-3 max-h-48 overflow-auto rounded-xl border border-white/10 bg-black/30 p-3 text-xs text-white/80">
              {this.state.message}
            </pre>
          </div>
        )
      )
    }
    return this.props.children
  }
}
