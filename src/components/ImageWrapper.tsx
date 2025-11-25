'use client'

import { useState } from 'react'
import Image from 'next/image'

interface ImageWrapperProps {
  src: string
  alt: string
  className: string
}

export default function ImageWrapper({ src, alt, className }: ImageWrapperProps) {
  const [error, setError] = useState(false)
  const fallbackImage = "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=800&auto=format&fit=crop"

  return (
    <Image 
      src={error ? fallbackImage : src} 
      alt={alt} 
      className={className} 
      onError={() => setError(true)}
      width={800}
      height={600}
    />
  )
}