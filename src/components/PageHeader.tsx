import React from 'react'

interface PageHeaderProps {
  title: string
  subtitle?: string
  breadcrumb?: React.ReactNode
}

export default function PageHeader({ title, subtitle, breadcrumb }: PageHeaderProps) {
  return (
    <div className="mb-8 animate-fade-in-down">
      {breadcrumb && (
        <div className="text-sm text-slate-400 mb-2 font-medium flex items-center gap-2">
          {breadcrumb}
        </div>
      )}
      <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-800 mb-3 drop-shadow-sm">
        {title} <span className="text-rose-400">.</span>
      </h1>
      {subtitle && <p className="text-lg text-slate-500 max-w-2xl leading-relaxed">{subtitle}</p>}
      <div className="h-1 w-20 bg-rose-300 rounded-full mt-4"></div>
    </div>
  )
}