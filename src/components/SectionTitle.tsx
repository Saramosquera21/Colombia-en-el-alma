import React from 'react'

interface SectionTitleProps {
  children: React.ReactNode
  align?: 'left' | 'center'
  color?: string
}

export default function SectionTitle({ children, align = "left", color = "text-slate-800" }: SectionTitleProps) {
  return (
    <h2 className={`text-2xl md:text-3xl font-bold ${color} mb-6 ${align === "center" ? "text-center" : "text-left"} flex items-center gap-2 ${align === "center" ? "justify-center" : ""}`}>
      {children}
    </h2>
  )
}