'use client'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { CITIES_DATA } from '../../../../data/cities'

export default function BogotaPage() {
  const city = CITIES_DATA.bogota

  // Array extendido de atracciones incluyendo 2 nuevos lugares
  const extendedAttractions = [
    ...city.attractions,
    {
      name: "La Candelaria Centro Histórico",
      desc: "El museo más importante de orfebrería prehispánica en el mundo, con más de 34,000 piezas de oro y tumbaga que exhiben el legado cultural de las culturas indígenas colombianas."
    },
    {
      name: "Monserrate",
      desc: "Icono natural de la ciudad a 3,152 metros sobre el nivel del mar. Ofrece una vista panorámica espectacular de Bogotá y se puede acceder por teleférico o funicular."
    }
  ]

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-12">
      <div className="max-w-6xl mx-auto bg-white shadow-2xl overflow-hidden rounded-none border border-slate-200">
        <div className="grid md:grid-cols-2">
          <div className="p-12 flex flex-col justify-center bg-slate-900 text-white">
            <Link 
              href="/proyecto/ciudades" 
              className="flex items-center gap-2 text-sm font-bold hover:underline mb-6 text-slate-300 group transition-all duration-300 hover:scale-105 hover:text-white"
            >
              <ArrowLeft size={16} className="group-hover:scale-110 transition-transform duration-300" /> 
              <span className="group-hover:tracking-wider transition-all duration-300">Volver a Ciudades</span>
            </Link>
            <h1 className="text-5xl font-serif mb-6">{city.name}</h1>
            <div className="w-12 h-1 bg-slate-500 mb-6"></div>
            <p className="text-slate-300 text-lg leading-relaxed font-light">{city.description}</p>
            <div className="mt-12 border border-slate-700 p-4 w-full">
              <span className="block text-xs text-slate-500 uppercase">HABITANTES</span>
              <span className="block text-2xl font-medium">{city.population}</span>
            </div>
          </div>
          <div className="h-full min-h-[400px] relative group">
            <img 
              src={city.image} 
              alt={city.name} 
              className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
            />
            
            {/* Señal interactiva */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <div className="bg-black/60 text-white p-4 rounded-lg backdrop-blur-sm transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium">Pasa el cursor sobre la imagen</span>
                </div>
              </div>
            </div>

            {/* Efecto de brillo al hover */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
          </div>
        </div>
        
        <div className="p-12 bg-slate-100">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-8 text-center">Puntos de Interés</h2>
          <div className="grid md:grid-cols-2 gap-8 mt-8">
            {extendedAttractions.map((attr, idx) => (
              <div key={idx} className="flex gap-4 items-start">
                <div className="bg-slate-900 text-white w-8 h-8 flex items-center justify-center font-serif shrink-0">{idx + 1}</div>
                <div>
                  <h4 className="font-bold text-slate-900 text-lg">{attr.name}</h4>
                  <p className="text-slate-600 mt-1">{attr.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}