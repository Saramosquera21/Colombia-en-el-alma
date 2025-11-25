'use client'

import Link from 'next/link'
import { Card, CardContent } from '../../../components/ui/card'
import { MapPin, ArrowRight, Home } from 'lucide-react'
import { CITIES_DATA } from '../../../data/cities'

export default function CitiesList() {
  console.log('CITIES_DATA:', CITIES_DATA) // Para debug

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 relative overflow-hidden">
      {/* Elementos decorativos de fondo */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
      <div className="absolute top-0 right-0 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-0 left-20 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
      <div className="absolute bottom-20 right-20 w-72 h-72 bg-indigo-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-6000"></div>

      {/* Patrón de puntos decorativos */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-transparent to-blue-100/20"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-12">
        
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="text-sm text-slate-600 mb-2 font-medium flex items-center justify-center gap-2">
            <Link href="/" className="hover:text-rose-500 transition-colors flex items-center gap-1">
              <Home size={14} /> Página Estudiantil
            </Link>
            <span>/</span>
            <Link href="/proyecto" className="hover:text-rose-500 transition-colors">Inicio</Link> 
            <span>/</span> 
            <span className="text-rose-500">Ciudades</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-800 mb-4">
            Destinos de Ensueño <span className="text-rose-400">.</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Descubre la magia de Colombia a través de sus ciudades más emblemáticas
          </p>
          <div className="h-1 w-24 bg-gradient-to-r from-rose-400 to-purple-400 rounded-full mt-6 mx-auto"></div>
        </div>

        {/* Section Title */}
        <div className="text-center mb-12">
          <p className="text-slate-600 max-w-md mx-auto">
            6 joyas colombianas que te robarán el corazón
          </p>
        </div>

        {/* Cities Grid - ESTA ES LA PARTE QUE FALTA */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Object.values(CITIES_DATA).map((city) => (
            <Link key={city.id} href={`/proyecto/ciudades/${city.id}`}>
              <Card className="group cursor-pointer relative overflow-hidden rounded-2xl bg-white/80 backdrop-blur-sm shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl border border-white/50">
                <div className="aspect-[4/3] overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200">
                  <img 
                    src={city.image} 
                    alt={city.name} 
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  
                  {/* Efecto de brillo al hover */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                </div>
                
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-2xl font-bold mb-2 drop-shadow-lg">{city.name}</h3>
                  <p className="text-sm font-medium opacity-90 flex items-center gap-2">
                    <MapPin size={14} /> 
                    <span className="drop-shadow-md">Colombia</span>
                  </p>
                </div>
                
                {/* Badge de tagline si existe */}
                {city.tagline && (
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-sm text-slate-800 text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                      {city.tagline}
                    </span>
                  </div>
                )}
                
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full opacity-0 transform translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 shadow-lg">
                  <ArrowRight className="text-slate-900 h-4 w-4" />
                </div>

                {/* Efecto de borde luminoso */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-rose-400/0 via-purple-400/0 to-blue-400/0 group-hover:from-rose-400/20 group-hover:via-purple-400/20 group-hover:to-blue-400/20 transition-all duration-500"></div>
              </Card>
            </Link>
          ))}
        </div>

        {/* Footer decorativo */}
        <div className="text-center mt-16 pt-8 border-t border-white/30">
          <p className="text-slate-600 text-sm">
            Descubre la riqueza cultural y natural de Colombia
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob { animation: blob 7s infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
        .animation-delay-6000 { animation-delay: 6s; }
      `}</style>
    </div>
  )
}