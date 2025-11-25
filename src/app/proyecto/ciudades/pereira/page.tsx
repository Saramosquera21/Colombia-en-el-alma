'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Card, CardContent } from '../../../../components/ui/card'
import { ArrowLeft, Coffee, Sun } from 'lucide-react'
import { CITIES_DATA } from '../../../../data/cities'

export default function PereiraPage() {
  const city = CITIES_DATA.pereira
  const [imageError, setImageError] = useState(false)

  // URL de respaldo
  const fallbackImage = 'https://www.pereira.gov.co/info/pereira_se/media/pub/thumbs/thpub_700X400_5734.webp'

  // Array extendido de atracciones incluyendo 2 nuevos lugares
  const extendedAttractions = [
    ...city.attractions,
    {
      name: "Parque del Café",
      desc: "Parque temático ubicado en Montenegro que celebra la cultura cafetera colombiana. Ofrece atracciones mecánicas, shows culturales y recorridos por plantaciones de café."
    },
    {
      name: "Bioma del Bosque Seco Tropical",
      desc: "Jardín botánico único en Colombia dedicado a la conservación del bosque seco tropical. Cuenta con senderos ecológicos y más de 600 especies de plantas nativas."
    }
  ]

  return (
    <div className="min-h-screen bg-amber-50/50 border-t-8 border-amber-600">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="flex justify-between items-center mb-10">
          <Link href="/proyecto/ciudades" className="flex items-center gap-2 text-sm font-bold hover:underline text-amber-700">
            <ArrowLeft size={16} /> Volver a Ciudades
          </Link>
          <span className="font-serif italic text-amber-800/60 text-lg">Eje Cafetero</span>
        </div>
        
        <div className="bg-white p-8 md:p-12 shadow-xl shadow-amber-100 rounded-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-amber-500 text-white text-xs font-bold px-12 py-1 transform translate-x-10 translate-y-6 rotate-45 shadow-md">
            {city.tagline}
          </div>
          
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-5xl font-serif text-slate-900 mb-6">{city.name}</h1>
              <div className="flex items-center gap-3 mb-6 text-amber-700">
                <Coffee size={20} />
                <span className="text-sm font-bold uppercase tracking-wider">{city.tagline}</span>
              </div>
              <p className="text-lg text-slate-600 font-serif leading-relaxed">{city.description}</p>
              
              <div className="mt-8 pt-6 border-t border-slate-100 flex gap-8">
                <div>
                  <span className="block text-xs text-slate-400 uppercase font-sans font-bold">POBLACIÓN</span>
                  <span className="font-serif text-2xl text-slate-800">{city.population}</span>
                </div>
                <div>
                  <span className="block text-xs text-slate-400 uppercase font-sans font-bold">CLIMA PROMEDIO</span>
                  <span className="font-serif text-2xl text-slate-800 flex items-center gap-1">
                    <Sun size={18} className="text-amber-400"/> 22°C
                  </span>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-white p-3 pb-12 shadow-lg rotate-2 border border-slate-100">
                {/* Imagen con manejo de errores */}
                <div className='bg-[url(/images/pereira.jpg)] bg-cover bg-no-repeat bg-center w-full h-80'>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-12 grid md:grid-cols-2 gap-6">
          {extendedAttractions.map((attr, idx) => (
            <div key={idx} className="bg-[#fffdf5] border border-amber-100 p-6 shadow-sm hover:shadow-md transition-shadow relative">
              <div className="absolute -top-3 -left-3 w-8 h-8 bg-amber-200 rounded-full opacity-50"></div>
              <h3 className="font-serif font-bold text-xl text-slate-800 mb-2 relative z-10">{attr.name}</h3>
              <p className="text-slate-600 font-sans text-sm relative z-10">{attr.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}