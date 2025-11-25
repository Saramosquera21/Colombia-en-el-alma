'use client'

import { MapPin, ArrowRight } from 'lucide-react'
import ImageWrapper from './ImageWrapper'
import Link from 'next/link'

interface City {
  id: string
  name: string
  population: string
  description: string
  image: string
  attractions: Array<{ name: string; desc: string }>
}

interface CityCardProps {
  city: City
}

export default function CityCard({ city }: CityCardProps) {
  return (
    <Link href={`/proyecto/ciudades/${city.id}`}>
      <div className="group cursor-pointer relative overflow-hidden rounded-xl bg-white shadow-md transition-all hover:-translate-y-1 hover:shadow-xl border border-slate-100">
        <div className="aspect-[4/3] overflow-hidden bg-slate-100">
          <ImageWrapper 
            src={city.image} 
            alt={city.name} 
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
          <h3 className="text-2xl font-bold mb-1 drop-shadow-md">{city.name}</h3>
          <p className="text-xs font-medium opacity-90 flex items-center gap-1">
            <MapPin size={12} /> Colombia
          </p>
        </div>
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm p-2 rounded-full opacity-0 transform translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 shadow-sm">
          <ArrowRight className="text-slate-900 h-4 w-4" />
        </div>
      </div>
    </Link>
  )
}