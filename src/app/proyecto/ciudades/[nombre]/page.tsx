'use client'

import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card'
import { ArrowLeft, Heart, Sparkles, MapPin } from 'lucide-react'
import { useParams } from "next/navigation";

export default function CityDetailPage() {
  const params = useParams();
  const ciudad = params?.nombre;

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Elementos decorativos de fondo */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float animation-delay-2000"></div>
      <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float animation-delay-4000"></div>
      
      {/* Corazones flotantes */}
      <div className="absolute top-20 right-20 animate-bounce">
        <Heart className="text-pink-400 fill-pink-400" size={24} />
      </div>
      <div className="absolute bottom-32 left-32 animate-bounce animation-delay-1000">
        <Heart className="text-purple-400 fill-purple-400" size={20} />
      </div>
      <div className="absolute top-40 left-20 animate-bounce animation-delay-1500">
        <Sparkles className="text-blue-400" size={18} />
      </div>

      <div className="max-w-md w-full relative z-10">
        {/* Botón de volver con amor */}
        <Link 
          href="/proyecto/ciudades" 
          className="flex items-center gap-3 px-6 py-3 bg-white/80 backdrop-blur-sm text-pink-600 font-semibold rounded-full shadow-lg hover:shadow-xl border border-pink-200 hover:bg-white hover:scale-105 hover:text-pink-700 transition-all duration-300 mb-8 group mx-auto w-fit"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform duration-300" />
          <span className="text-base">Volver a Ciudades</span>
        </Link>

        {/* Tarjeta principal con mucho amor */}
        <Card className="w-full bg-white/90 backdrop-blur-md border-0 shadow-2xl transform hover:scale-105 transition-transform duration-500">
          <div className="absolute -top-3 -right-3 w-8 h-8 bg-pink-400 rounded-full flex items-center justify-center">
            <Sparkles className="text-white" size={16} />
          </div>
          <CardHeader className="text-center pb-4 relative">
            <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
              <MapPin className="text-pink-500 fill-pink-500" size={24} />
            </div>
            <CardTitle className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent mt-4">
              {ciudad}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-6">
            <p className="text-slate-600 text-lg leading-relaxed">
              Esta página está llena de <span className="text-pink-500 font-semibold">amor y magia</span> 
              <br />
              Mostrando el poder de las rutas dinámicas
            </p>
            
            <div className="bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-200 rounded-2xl p-4 transform hover:scale-102 transition-transform duration-300">
              <p className="text-sm text-pink-800 font-medium">
                <strong>Ruta </strong> /proyecto/ciudades/{ciudad}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Imagen con marco especial */}
        <div className="mt-8 transform hover:scale-105 transition-transform duration-500">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-pink-400 to-purple-500 rounded-2xl blur-md opacity-30 transform -rotate-2"></div>
            <div className="bg-[url(/images/naturalez.jpg)] bg-cover bg-no-repeat bg-center w-full h-80 rounded-2xl shadow-2xl border-4 border-white relative z-10"></div>
            <div className="absolute -bottom-3 -right-3 w-6 h-6 bg-pink-400 rounded-full"></div>
            <div className="absolute -top-3 -left-3 w-6 h-6 bg-purple-400 rounded-full"></div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
      `}</style>
    </div>
  )
}