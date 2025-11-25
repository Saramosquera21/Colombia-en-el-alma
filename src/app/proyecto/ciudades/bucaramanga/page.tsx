'use client'

import Link from 'next/link'
import { Card, CardContent } from '../../../../components/ui/card'
import { Button } from '../../../../components/ui/button'
import { ArrowLeft, MapPin, Camera, Leaf, Images } from 'lucide-react'
import { CITIES_DATA } from '../../../../data/cities'
import { useState } from 'react'

export default function BucaramangaPage() {
  const city = CITIES_DATA.bucaramanga
  const [showGallery, setShowGallery] = useState(false)
  const extendedAttractions = [
    ...city.attractions,
    {
      name: "Jardín Botánico Eloy Valenzuela",
      desc: "Santuario de flora con más de 500 especies de plantas, senderos ecológicos y colecciones de orquídeas y bromelias. Centro de investigación y conservación ambiental."
    },
    {
      name: "Catedral de la Sagrada Familia",
      desc: "Principal templo religioso de Bucaramanga, conocida como Catedral de San Laureano. Arquitectura neoclásica con imponente fachada y vitrales históricos."
    }
  ]

  // Galería de imágenes de Bucaramanga
  const galleryImages = [
    {
      url: "https://www.amb.com.co/amb/wp-content/uploads/2021/12/Pasillo-Siete-Guerreros.jpg",
      title: "Parque del Agua",
      description: "Moderno parque urbano con espectaculares fuentes danzantes y shows de agua, luz y música"
    },
    {
      url: "https://www.santandercompetitivo.org/imagenes/vdo_proyectos//proy_f3ae2f191b630d6c533f587c2ff609fc1767c27b.jpg",
      title: "Ecoparque Cerro del Santísimo",
      description: "Mirador turístico con el Cristo Redentor y teleférico, ofrece vistas panorámicas espectaculares"
    },
    {
      url: "https://q-xx.bstatic.com/xdata/images/hotel/840x460/522454146.jpg?k=36685b8d4f401301ba3d0875ee65b5dedc5490fe1e80abeb5b991752fc8e6cc5&o=",
      title: "Mesa de Ruitoque",
      description: "Mirador natural ideal para parapente con impresionantes vistas del cañón del río de Oro"
    },
    {
      url: "https://colombia.travel/sites/default/files/styles/imagen_650x450_escala_y_recorte/public/actividades/Jardi%CC%81n%20Bota%CC%81nico%20Eloy%20Valenzuela.jpg?itok=XZHMtv4C",
      title: "Jardín Botánico Eloy Valenzuela",
      description: "Santuario de flora con más de 500 especies de plantas y senderos ecológicos"
    },
    {
      url: "https://lh3.googleusercontent.com/gps-cs-s/AG0ilSy_jXV5Ial_Obw2nBTQr5aWR_0hAfiMsmGZbQb3Fc2AezbkLnmlcYNRqyOHPWoO48TBBt-fzwHwE_oBCZ1-SUhruEC6tqE1AuW246xHvbhdUugeus3sHfcLRlBrroacVIO_IERo0Q=s680-w680-h510-rw",
      title: "Catedral de la Sagrada Familia",
      description: "Principal templo religioso de la ciudad con arquitectura neoclásica e imponente fachada"
    },
    {
      url: "https://www.periodico15.com/wp-content/uploads/2017/03/DSC_0241-1021x580.jpg",
      title: "Centro de Bucaramanga",
      description: "Zona comercial y cultural con arquitectura tradicional y ambiente vibrante"
    },
    {
      url: "https://lh3.googleusercontent.com/gps-cs-s/AG0ilSzvvBuTHcVUpX-YuYxfSwHTbswujvu-IW2qk6wv1LeM4LB5NN9y1ONA0jxSBhfeicW5zEng9PQsG6UK7xoQOAoOcgnKcKQ7htJyg4wiptYOM-jatIvKChz_cqaJc_CUdguVqWHM=s680-w680-h510-rw",
      title: "Parque García Rovira",
      description: "Parque principal del centro histórico, punto de encuentro cultural y social"
    },
    {
      url: "https://colombia.travel/sites/default/files/santander_chicamocha_0.jpg",
      title: "Cañón del Chicamocha",
      description: "Majestuoso cañón ubicado cerca de la ciudad, uno de los atractivos naturales más importantes"
    },
    {
      url: "https://www.vanguardia.com/resizer/v2/bucaramanga-GEJSHOCT4FH3JF5L3AUEHRGFJQ.jpeg?auth=7404b63284c95054125cebb726ae11afe996868627c9de8d5438897b8219e715&smart=true&width=1200&height=800&quality=70",
      title: "Plaza Cívica Luis Carlos Galán",
      description: "Espacio público moderno para eventos culturales y actividades comunitarias"
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {showGallery ? (
        // Vista de Galería
        <div className="min-h-screen bg-gradient-to-br from-lime-50 to-emerald-50 p-6">
          <div className="max-w-7xl mx-auto">
            {/* Header de la galería */}
            <div className="flex flex-col sm:flex-row items-center justify-between mb-8 gap-4">
              <button 
                onClick={() => setShowGallery(false)}
                className="inline-flex items-center gap-3 px-6 py-3 bg-white/90 backdrop-blur-sm text-lime-700 font-bold rounded-full shadow-lg hover:shadow-xl border border-lime-200 hover:bg-white hover:scale-105 transition-all duration-300 group"
              >
                <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform duration-300" />
                <span className="text-base">Volver a la ciudad</span>
              </button>
              <div className="text-center">
                <h2 className="text-3xl font-bold text-lime-900 mb-2">Galería de {city.name}</h2>
                <p className="text-lime-600">Descubre la belleza de la Ciudad Bonita</p>
              </div>
              <div className="w-32"></div> {/* Espaciador para alinear */}
            </div>

            {/* Grid de galería */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {galleryImages.map((image, index) => (
                <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group cursor-pointer">
                  <div className="aspect-[4/3] overflow-hidden relative">
                    <img 
                      src={image.url} 
                      alt={image.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
                      <Camera className="inline-block mr-2" size={16} />
                      <span className="text-sm">Ver más</span>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-lime-900 text-lg mb-1">{image.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{image.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        // Vista normal de la ciudad
        <>
          <div className="h-[50vh] bg-lime-50 relative overflow-hidden rounded-b-[3rem]">
            <img src={city.image} alt={city.name} className="w-full h-full object-cover opacity-90" />
            <div className="absolute inset-0 bg-gradient-to-t from-lime-900/60 to-transparent"></div>
            <div className="absolute bottom-10 left-0 w-full px-6 md:px-12 text-white">
              <Link 
                href="/proyecto/ciudades" 
                className="inline-flex items-center gap-3 px-6 py-3 bg-white/90 backdrop-blur-sm text-lime-700 font-bold rounded-full shadow-lg hover:shadow-xl border border-lime-200 hover:bg-white hover:scale-105 hover:text-lime-800 transition-all duration-300 mb-4 group"
              >
                <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform duration-300" />
                <span className="text-base">Volver a Ciudades</span>
              </Link>
              
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight">{city.name}</h1>
              <div className="flex items-center gap-2 mt-2 text-lime-200">
                <Leaf size={18} /> <span className="font-medium tracking-wide">{city.tagline}</span>
              </div>
            </div>
          </div>
          
          <div className="max-w-5xl mx-auto px-6 py-12">
            <div className="flex flex-col md:flex-row gap-12">
              <div className="md:w-2/3">
                <h2 className="text-2xl font-bold text-lime-900 mb-6 flex items-center gap-2">
                  <span className="w-8 h-1 bg-lime-500 rounded-full"></span> Resumen
                </h2>
                <p className="text-xl text-slate-600 leading-relaxed font-light mb-10">{city.description}</p>
                
                <div className="space-y-6">
                  {extendedAttractions.map((attr, idx) => (
                    <div key={idx} className="bg-lime-50 p-8 rounded-3xl hover:bg-lime-100 transition-colors cursor-default group">
                      <div className="flex items-center gap-4 mb-3">
                        <div className="bg-white p-3 rounded-full shadow-sm text-lime-600 group-hover:scale-110 transition-transform duration-300">
                          <MapPin size={20} />
                        </div>
                        <h3 className="text-xl font-bold text-lime-900 group-hover:text-lime-800 transition-colors">{attr.name}</h3>
                      </div>
                      <p className="text-slate-700 ml-16 group-hover:text-slate-800 transition-colors">{attr.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="md:w-1/3">
                <div className="sticky top-8 bg-white border border-lime-100 shadow-2xl shadow-lime-100/50 rounded-[2rem] p-8 hover:shadow-2xl transition-shadow duration-300">
                  <div className="text-center mb-6">
                    <span className="text-xs font-bold text-lime-600 bg-lime-100 px-3 py-1 rounded-full uppercase">ESTADÍSTICAS</span>
                  </div>
                  <div className="text-center mb-8">
                    <span className="text-4xl font-bold text-slate-800">{city.population}</span>
                    <p className="text-sm text-slate-400">Habitantes</p>
                  </div>
                  <hr className="border-lime-100 my-6"/>
                  <Button 
                    onClick={() => setShowGallery(true)}
                    className="w-full bg-lime-600 hover:bg-lime-700 text-white rounded-xl h-12 transition-all duration-300 hover:scale-105 group"
                  >
                    <Images className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform" /> 
                    Ver Galería
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}