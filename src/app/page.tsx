'use client'
import StudentCard from '../components/StudentCard'
import { Button } from '../components/ui/button'
import { ArrowRight, Heart, Code, Palette, Database, Globe, Download, Mail, Github, Linkedin, BookOpen, Award, Calendar } from 'lucide-react'
import Link from 'next/link'

export default function StudentPage() {
  const skills = [
    { name: 'Frontend Development', icon: Code, level: 90 },
    { name: 'UI/UX Design', icon: Palette, level: 85 },
    { name: 'React & Next.js', icon: Globe, level: 88 },
    { name: 'Database Management', icon: Database, level: 75 }
  ]

  const projects = [
    { 
      name: 'Plataforma de Bienestar Mental', 
      tech: 'HTML · JavaScript · CSS',
      description: 'Un espacio creado para acompañar, escuchar y aliviar. Cada pantalla busca ser un respiro para quien la mire; una interfaz que abra un lugar seguro, silencioso y cálido.',
      demoLink: 'https://github.com/Saramosquera21/1er-trabajo.git'
    },
    { 
      name: 'Notto — App Creativa de Kuromi', 
      tech: 'HTML · JavaScript · CSS',
      description: 'Un rincón lleno de ternura y personalidad, donde lo visual y lo lúdico encuentran equilibrio. Detalles pequeños, alma grande.',
      demoLink: 'https://github.com/Saramosquera21/kuromi-y-sus-amigos.git'
    },
    { 
      name: 'App de Gestión de Mascotas', 
      tech: 'React · CRUD · Gestión de datos',
      description: 'Sistema completo para el registro y gestión de mascotas, permitiendo crear, leer, actualizar y eliminar información de manera intuitiva y organizada.',
      demoLink: 'https://github.com/Saramosquera21/pets-crud.git'
    },
    { 
      name: 'Galería Interactiva de Diseños', 
      tech: 'HTML · CSS · Microinteracciones',
      description: 'Una colección donde exploro texturas, colores y movimientos sutiles. Es un espacio donde mi intuición estética habla sin usar palabras.',
      demoLink: '#'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-purple-50 to-blue-50 relative overflow-hidden">
      {/* Elementos decorativos de fondo */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-rose-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-0 left-20 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-6000"></div>

      <div className="relative z-10 container mx-auto px-4 py-12">
        
        {/* Header Principal */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-black text-slate-800 mb-6 tracking-tight">
            Hola, soy <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-purple-600">Sara</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Desarrolladora Frontend
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
              <BookOpen size={16} className="text-rose-500" />
              <span className="text-sm text-slate-700">Técnico en ADSO</span>
            </div>
            <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
              <Award size={16} className="text-purple-500" />
              <span className="text-sm text-slate-700">SENA 2025-4</span>
            </div>
            <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
              <Calendar size={16} className="text-blue-500" />
              <span className="text-sm text-slate-700">Web React</span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-12 items-start">
          
          {/* Columna Izquierda - Tarjeta del Estudiante */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <StudentCard 
                name="Desarrolladora" 
                program="Tecnología en Análisis y Desarrollo de Software"
                photoUrl="/images/sare.png"
                bio="Busco que cada proyecto transmita calma, armonía, propósito y profesionalismo. Que quien lo vea sienta que detrás hay una mente que piensa, un corazón que escucha y una sensibilidad que observa el mundo con profundidad."
              />
              
              {/* Botones de acción */}
              <div className="mt-6 space-y-3">
                <Link href="/proyecto" className="block">
                  <Button size="lg" variant="pastel" className="w-full font-bold text-lg py-6">
                    <Globe className="mr-2 h-5 w-5" />
                    Ver Proyecto Principal
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* Columna Derecha - Contenido Adicional */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Sección Sobre Mí */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50">
              <h2 className="text-3xl font-bold text-slate-800 mb-6 flex items-center gap-3">
                <Heart className="text-rose-500 fill-rose-500" size={28}/>
                Sobre Mí
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  Soy una creadora de experiencias digitales que se tejen desde dentro.
                  Me muevo entre colores, estructuras y silencios que hablan; encuentro belleza en lo mínimo, en la precisión, en el detalle que sostiene todo sin pedir aplausos.
                </p>
                <p>
                  Mi trabajo nace de un lugar íntimo donde la lógica se mezcla con la emoción. Ahí es donde las ideas empiezan a tomar forma: primero como un latido, luego como un concepto, y finalmente como algo que mira hacia afuera con vida propia.
                </p>
                <p>
                  Para mí, crear es un acto profundamente humano. Cada proyecto es un espacio donde dejo mi forma de sentir el mundo: mi sensibilidad, mi atención a lo que otros no ven, mi forma de abrazar los detalles. No busco solo soluciones, busco conexiones. Que lo que hago transmita calidez, autenticidad y la certeza de que detrás de cada línea de código hay una persona que piensa con el alma. Mi esencia está en lo que diseño y como me expreso al momento de mostrarlo ante el mundo.
                </p>
              </div>
            </div>

            {/* Sección Habilidades Técnicas */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50">
              <h2 className="text-3xl font-bold text-slate-800 mb-6">Habilidades Técnicas</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {skills.map((skill, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <skill.icon className="h-4 w-4 text-rose-500" />
                        <span className="font-medium text-slate-700">{skill.name}</span>
                      </div>
                      <span className="text-sm text-slate-500">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-rose-500 to-purple-600 h-2 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sección Proyectos Destacados */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50">
              <h2 className="text-3xl font-bold text-slate-800 mb-6">Proyectos Destacados</h2>
              <div className="space-y-6">
                {projects.map((project, index) => (
                  <div key={index} className="bg-white rounded-xl border border-slate-200 hover:border-rose-200 transition-all duration-300 hover:shadow-md p-6">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="font-bold text-xl text-slate-800 mb-2">{project.name}</h3>
                        <p className="text-sm text-rose-600 font-medium mb-3">{project.tech}</p>
                        <p className="text-slate-600 leading-relaxed text-sm">{project.description}</p>
                      </div>
                      <a 
                        href={project.demoLink} 
                        target="_blank" 
                        rel="noopener noreferrer"
                      >
                        <Button variant="outline" size="sm" className="sm:self-start">
                          Ver Demo
                        </Button>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sección Logros - Versión simplificada */}
            <div className="bg-gradient-to-r from-rose-500 to-purple-600 rounded-2xl p-8 text-white text-center">
              <h2 className="text-3xl font-bold mb-4">Mi Trayectoria</h2>
              <p className="text-rose-100 text-lg mb-6">
                4.8 de promedio académico · 7 proyectos completados · 3 certificaciones
              </p>
              <p className="text-rose-50">
                Comprometida con el aprendizaje continuo y la excelencia en cada proyecto
              </p>
            </div>

          </div>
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