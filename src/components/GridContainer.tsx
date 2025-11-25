import React from 'react'

interface GridContainerProps {
  children: React.ReactNode
  cols?: 1 | 2 | 3 | 4
}

export default function GridContainer({ children, cols = 3 }: GridContainerProps) {
  const gridCols = {
    1: "grid-cols-1",
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
  }

  return (
    <div className={`grid ${gridCols[cols]} gap-6 md:gap-8`}>
      {children}
    </div>
  )
}