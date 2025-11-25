'use client'

import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card'
import { Button } from '../../components/ui/button'
import { Home, Info, MapPin, Mail, ArrowRight } from 'lucide-react'  // ← Agrega Home aquí

// ... el resto del código
export default function ProjectHome() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-orange-50 to-amber-50 relative overflow-hidden">
      {/* Elementos decorativos de fondo */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-rose-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
      <div className="absolute top-0 right-0 w-80 h-80 bg-amber-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-0 left-20 w-80 h-80 bg-orange-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
      <div className="absolute bottom-20 right-20 w-80 h-80 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-6000"></div>

      {/* Patrón de puntos decorativos */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-transparent to-rose-100/20"></div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 py-12">
        
        {/* Header */}
<div className="mb-12 text-center">
  <div className="text-sm text-slate-600 mb-2 font-medium flex items-center justify-center gap-2">
    <Link href="/" className="hover:text-rose-500 transition-colors flex items-center gap-1">
      <Home size={14} className="mr-1"/> Página Estudiantil
    </Link>
    <span>/</span>
    <span className="text-rose-500">Directorio Turístico</span>
  </div>
  <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-800 mb-4">
    Directorio Turístico <span className="text-rose-400">.</span>
  </h1>
  <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
    Descubre la magia de Colombia a través de sus ciudades más emblemáticas. Un viaje de colores, cultura y tradición.
  </p>
  <div className="h-1 w-24 bg-gradient-to-r from-rose-400 to-amber-400 rounded-full mt-6 mx-auto"></div>
</div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          
          {/* Left Column - About Card */}
          <Card className="border-l-4 border-l-rose-400 shadow-xl bg-white/80 backdrop-blur-sm border-white/50">
            <CardHeader className="bg-rose-50/50 pb-4 border-b border-rose-100">
              <CardTitle className="text-rose-900 flex items-center gap-2">
                <Info size={20}/> ① Sobre el Proyecto
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <p className="text-slate-600 leading-relaxed mb-4">
                Esta aplicación web interactiva utiliza componentes modulares y estilos responsivos con TailwindCSS.
              </p>
              <ul className="list-disc list-inside mt-2 text-sm text-slate-500 space-y-1 ml-2">
                <li>Rutas estáticas con diseños únicos.</li>
                <li>Rutas dinámicas.</li>
                <li>Componentes reutilizables.</li>
              </ul>
            </CardContent>
          </Card>

          {/* Right Column - Action Cards */}
          <div className="space-y-6">
            
            {/* Explore Cities Card */}
            <Link href="/proyecto/ciudades">
              <Card className="group hover:border-rose-300 transition-all duration-500 cursor-pointer bg-white/80 backdrop-blur-sm border-white/50 shadow-lg hover:shadow-xl hover:-translate-y-1">
                <CardContent className="p-6 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-full group-hover:from-blue-600 group-hover:to-blue-700 transition-all duration-300 shadow-md group-hover:shadow-lg">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-slate-800 group-hover:text-slate-900 transition-colors">
                        ② Explorar Ciudades
                      </h3>
                      <p className="text-slate-500 text-sm group-hover:text-slate-600 transition-colors">
                        Ver el listado de 6 destinos
                      </p>
                    </div>
                  </div>
                  <div className="bg-white/80 p-2 rounded-full shadow-sm group-hover:bg-white transition-colors">
                    <ArrowRight className="text-slate-400 group-hover:text-rose-400 transition-colors duration-300 group-hover:translate-x-1" size={20} />
                  </div>
                </CardContent>
                
                {/* Efecto de borde luminoso */}
                <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-400/0 via-rose-400/0 to-purple-400/0 group-hover:from-blue-400/10 group-hover:via-rose-400/10 group-hover:to-purple-400/10 transition-all duration-500"></div>
              </Card>
            </Link>

            {/* Contact Card */}
            <Link href="/proyecto/contacto">
              <Card className="group hover:border-green-300 transition-all duration-500 cursor-pointer bg-white/80 backdrop-blur-sm border-white/50 shadow-lg hover:shadow-xl hover:-translate-y-1">
                <CardContent className="p-6 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-gradient-to-br from-green-500 to-green-600 text-white rounded-full group-hover:from-green-600 group-hover:to-green-700 transition-all duration-300 shadow-md group-hover:shadow-lg">
                      <Mail size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-slate-800 group-hover:text-slate-900 transition-colors">
                        ③ Contáctanos
                      </h3>
                      <p className="text-slate-500 text-sm group-hover:text-slate-600 transition-colors">
                        Envía tus sugerencias
                      </p>
                    </div>
                  </div>
                  <div className="bg-white/80 p-2 rounded-full shadow-sm group-hover:bg-white transition-colors">
                    <ArrowRight className="text-slate-400 group-hover:text-green-400 transition-colors duration-300 group-hover:translate-x-1" size={20} />
                  </div>
                </CardContent>
                
                {/* Efecto de borde luminoso */}
                <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-green-400/0 via-emerald-400/0 to-teal-400/0 group-hover:from-green-400/10 group-hover:via-emerald-400/10 group-hover:to-teal-400/10 transition-all duration-500"></div>
              </Card>
            </Link>

          </div>
        </div>

        {/* Footer decorativo */}
        <div className="text-center mt-16 pt-8 border-t border-white/30">
          <p className="text-slate-600 text-sm">
            Explora la diversidad y belleza de Colombia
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