'use client'

import Link from 'next/link'
import { Card, CardContent } from '../../../../components/ui/card'
import { ArrowLeft } from 'lucide-react'
import { CITIES_DATA } from '../../../../data/cities'

export default function CaliPage() {
  const city = CITIES_DATA.cali

  // Array extendido de atracciones incluyendo 2 nuevos lugares
  const extendedAttractions = [
    ...city.attractions,
    {
      name: "Museo La Tertulia",
      desc: "Es uno de los espacios culturales más importantes de la ciudad. Se destaca por su colección de arte moderno y contemporáneo, su cinemateca y sus exposiciones temporales."
    },
    {
      name: "Plaza de Caicedo",
      desc: "Plaza principal y corazón histórico de Cali. Rodeada de importantes edificios como la Catedral y el Palacio de Justicia, es el epicentro cívico y cultural de la ciudad."
    }
  ]

  return (
    <div className="min-h-screen bg-fuchsia-50 pb-20">
      <div className="h-[40vh] relative">
        <img src={city.image} alt={city.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-fuchsia-50/90"></div>
        <div className="absolute bottom-0 left-0 w-full p-8 md:p-16">
          {/* Botón mejorado */}
          <Link 
            href="/proyecto/ciudades" 
            className="inline-flex items-center gap-3 px-6 py-3 bg-white/90 backdrop-blur-sm text-purple-700 font-bold rounded-full shadow-lg hover:shadow-xl border border-purple-200 hover:bg-white hover:scale-105 hover:text-purple-800 transition-all duration-300 mb-6 group"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform duration-300" />
            <span className="text-base">Volver a Ciudades</span>
          </Link>
          
          <h1 className="text-6xl font-black text-purple-900 tracking-tighter mb-2">{city.name}</h1>
          <span className="bg-fuchsia-500 text-white px-4 py-1 rounded-full text-sm font-bold tracking-wide">
            {city.tagline}
          </span>
        </div>
      </div>
      
      <div className="max-w-5xl mx-auto px-6 -mt-10 relative z-10">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-8">
            <Card className="border-none shadow-xl shadow-purple-100/50">
              <CardContent className="p-8">
                <h2 className="text-2xl md:text-3xl font-bold text-purple-800 mb-6">Descripción</h2>
                <p className="text-lg text-slate-600 leading-relaxed">{city.description}</p>
              </CardContent>
            </Card>
            
            <div className="space-y-6">
              {extendedAttractions.map((attr, idx) => (
                <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-purple-100">
                  <h4 className="font-bold text-purple-900 text-xl mb-3">{attr.name}</h4>
                  <p className="text-slate-600">{attr.desc}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="md:col-span-1">
            <div className="bg-purple-900 text-purple-50 p-8 rounded-2xl shadow-lg text-center">
              <h3 className="text-sm uppercase tracking-widest opacity-70 mb-1">POBLACIÓN</h3>
              <p className="text-4xl font-bold">{city.population}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}