'use client'

import Link from 'next/link'
import { Card, CardContent } from '../../../../components/ui/card'
import { ArrowLeft } from 'lucide-react'
import { CITIES_DATA } from '../../../../data/cities'

export default function CartagenaPage() {
  const city = CITIES_DATA.cartagena

  // Array extendido de atracciones incluyendo 2 nuevos lugares
  const extendedAttractions = [
    ...city.attractions,
    {
      name: "Barrio de Getsemaní",
      desc: "Es una zona vibrante y llena de historia conocida por su ambiente bohemio y auténtico. Sus calles estrechas están adornadas con murales coloridos, casas coloniales y una vida cultural muy activa. Es un lugar donde se mezclan la música, la gastronomía local y la tradición cartagenera."
    },
    {
      name: "Playa Blanca",
      desc: "Una de las playas más hermosas del Caribe colombiano, ubicada en la Isla de Barú. Con arena blanca y aguas cristalinas, es un paraíso tropical imperdible."
    }
  ]

  return (
    <div className="min-h-screen bg-orange-50 font-sans">
      <div className="w-full h-[60vh] relative overflow-hidden">
        <img src={city.image} alt={city.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-orange-900/20 mix-blend-multiply"></div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
          {/* INTERCAMBIADO: Arriba el nombre de la ciudad */}
          <h1 className="text-7xl md:text-9xl font-black text-white drop-shadow-lg opacity-90 uppercase tracking-tighter">
            {city.name}
          </h1>
          {/* INTERCAMBIADO: Abajo el tagline */}
          <span className="text-white text-xl font-medium tracking-widest bg-black/20 px-6 py-2 backdrop-blur-md rounded-full mt-4">
            {city.tagline}
          </span>
        </div>
      </div>
      
      <div className="max-w-4xl mx-auto px-6 py-12 -mt-20 relative z-10">
        {/* Botón de volver mejorado */}
        <Link 
          href="/proyecto/ciudades" 
          className="inline-flex items-center gap-3 px-6 py-3 bg-white/90 backdrop-blur-sm text-orange-600 font-bold rounded-full shadow-lg hover:shadow-xl border border-orange-200 hover:bg-white hover:scale-105 hover:text-orange-700 transition-all duration-300 mb-6 mx-auto group w-fit"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform duration-300" />
          <span className="text-base">Volver a Ciudades</span>
        </Link>
        
        <Card className="bg-white/90 backdrop-blur-md border-none shadow-2xl mb-8">
          <CardContent className="p-8 md:p-12 text-center">
            <p className="text-2xl text-orange-950 font-light leading-normal">{city.description}</p>
          </CardContent>
        </Card>
        
        <div className="grid md:grid-cols-2 gap-6">
          {extendedAttractions.map((attr, idx) => (
            <div key={idx} className="bg-orange-100 rounded-3xl p-8 text-center hover:bg-orange-200 transition-colors">
              <h3 className="font-bold text-xl text-orange-800 mb-2">{attr.name}</h3>
              <p className="text-orange-900/70">{attr.desc}</p>
            </div>
          ))}
        </div>
        
        <div className="mt-10 text-center">
          <div className="inline-block border-2 border-orange-300 px-8 py-4 rounded-lg">
            <span className="block text-sm text-orange-400 uppercase tracking-widest mb-1">POBLACIÓN</span>
            <span className="text-4xl font-bold text-orange-900">{city.population}</span>
          </div>
        </div>
      </div>
    </div>
  )
}