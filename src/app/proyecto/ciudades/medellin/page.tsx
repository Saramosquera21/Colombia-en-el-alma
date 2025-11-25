'use client'

import Link from 'next/link'
import { Card, CardContent } from '../../../../components/ui/card'
import { ArrowLeft, Users, Star } from 'lucide-react'
import { CITIES_DATA } from '../../../../data/cities'

export default function MedellinPage() {
  const city = CITIES_DATA.medellin

  // Array extendido de atracciones incluyendo las duplicadas y nuevas
  const extendedAttractions = [
    ...city.attractions,
    // Nuevos atractivos turísticos
    {
      name: "Parque de los Pies Descalzos",
      desc: "Es un espacio urbano diseñado para que los visitantes se conecten con la naturaleza a través de los sentidos. Su principal atractivo es caminar descalzo por zonas de arena, agua y césped, creando una experiencia relajante y lúdica en medio de la ciudad."
    },
    {
      name: "Pueblito Paisa",
      desc: "Réplica de un pueblo tradicional antioqueño ubicado en la cima del Cerro Nutibara. Ofrece una vista panorámica de la ciudad y muestra la arquitectura típica de la región paisa."
    },
  ]

  return (
    <div className="min-h-screen bg-emerald-50 pb-20">
      <div className="h-[40vh] relative">
        <img src={city.image} alt={city.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-emerald-50/90"></div>
        <div className="absolute bottom-0 left-0 w-full p-8 md:p-16">
          {/* Botón mejorado */}
          <Link 
            href="/proyecto/ciudades" 
            className="inline-flex items-center gap-3 px-6 py-3 bg-white/90 backdrop-blur-sm text-emerald-700 font-bold rounded-full shadow-lg hover:shadow-xl border border-emerald-200 hover:bg-white hover:scale-105 hover:text-emerald-800 transition-all duration-300 mb-6 group"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform duration-300" />
            <span className="text-base">Volver a Ciudades</span>
          </Link>
          
          <h1 className="text-6xl font-black text-emerald-900 tracking-tighter mb-2">{city.name}</h1>
          <span className="bg-emerald-500 text-white px-4 py-1 rounded-full text-sm font-bold tracking-wide">
            {city.tagline}
          </span>
        </div>
      </div>
      
      <div className="max-w-5xl mx-auto px-6 -mt-10 relative z-10">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-8">
            <Card className="border-none shadow-xl shadow-emerald-100/50">
              <CardContent className="p-8">
                <h2 className="text-2xl md:text-3xl font-bold text-emerald-800 mb-6">Descripción</h2>
                <p className="text-lg text-slate-600 leading-relaxed">{city.description}</p>
              </CardContent>
            </Card>
            
            <div className="grid md:grid-cols-2 gap-6">
              {extendedAttractions.map((attr, idx) => (
                <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-emerald-100 hover:border-emerald-300 transition-colors">
                  <Star className="text-emerald-400 mb-3" />
                  <h4 className="font-bold text-emerald-900 mb-2">{attr.name}</h4>
                  <p className="text-sm text-slate-500">{attr.desc}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="md:col-span-1">
            <div className="bg-emerald-900 text-emerald-50 p-8 rounded-2xl shadow-lg">
              <Users className="w-10 h-10 mb-4 opacity-80" />
              <h3 className="text-sm uppercase tracking-widest opacity-70 mb-1">POBLACIÓN</h3>
              <p className="text-4xl font-bold">{city.population}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}