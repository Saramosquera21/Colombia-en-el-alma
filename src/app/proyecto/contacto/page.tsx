'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Card, CardContent } from '../../../components/ui/card'
import { Input } from '../../../components/ui/input'
import { Textarea } from '../../../components/ui/textarea'
import { Button } from '../../../components/ui/button'
import { Home, Send, CheckCircle, AlertCircle } from 'lucide-react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError('')

    // Validación básica
    if (!formData.name || !formData.email || !formData.message) {
      setError('Por favor completa todos los campos')
      setIsSubmitting(false)
      return
    }

    if (!formData.email.includes('@')) {
      setError('Por favor ingresa un correo electrónico válido')
      setIsSubmitting(false)
      return
    }

    // Simulación de envío (2 segundos)
    try {
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Simular éxito o error aleatorio (90% éxito, 10% error)
      const isSuccess = Math.random() > 0.1
      
      if (isSuccess) {
        setIsSubmitted(true)
        setFormData({ name: '', email: '', message: '' })
      } else {
        setError('Error al enviar el mensaje. Por favor intenta nuevamente.')
      }
    } catch (err) {
      setError('Error inesperado. Por favor intenta más tarde.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const resetForm = () => {
    setIsSubmitted(false)
    setError('')
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 relative overflow-hidden">
      {/* Elementos decorativos de fondo */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-emerald-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
      <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-0 left-20 w-80 h-80 bg-teal-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
      <div className="absolute bottom-20 right-20 w-80 h-80 bg-green-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-6000"></div>

      {/* Patrón de puntos decorativos */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-transparent to-emerald-100/20"></div>

      <div className="relative z-10 max-w-2xl mx-auto px-4 py-12">
        
        {/* Breadcrumb */}
        <div className="text-sm text-slate-600 mb-2 font-medium flex items-center justify-center gap-2">
          <Link href="/proyecto" className="hover:text-emerald-500 transition-colors flex items-center gap-1">
            <Home size={14} className="mr-1"/> Inicio
          </Link>
          <span>/</span>
          <span className="text-emerald-500">Contacto</span>
        </div>

        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-800 mb-4">
            Contáctanos <span className="text-emerald-400">.</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl leading-relaxed">
            Escríbenos tus dudas. Estamos aquí para ayudarte.
          </p>
          <div className="h-1 w-24 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full mt-6 mx-auto"></div>
        </div>

        {/* Mensaje de éxito */}
        {isSubmitted && (
          <div className="mb-6 p-6 bg-white/80 backdrop-blur-sm border border-emerald-200 rounded-xl shadow-lg flex items-center gap-4 animate-fade-in">
            <div className="p-2 bg-emerald-100 rounded-full">
              <CheckCircle className="text-emerald-500" size={24} />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-emerald-800">¡Mensaje enviado con éxito!</h3>
              <p className="text-emerald-600 text-sm">Te contactaremos pronto. Gracias por escribirnos.</p>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={resetForm}
              className="text-emerald-700 border-emerald-300 hover:bg-emerald-50"
            >
              Enviar otro
            </Button>
          </div>
        )}

        {/* Mensaje de error */}
        {error && !isSubmitted && (
          <div className="mb-6 p-6 bg-white/80 backdrop-blur-sm border border-red-200 rounded-xl shadow-lg flex items-center gap-4 animate-fade-in">
            <div className="p-2 bg-red-100 rounded-full">
              <AlertCircle className="text-red-500" size={24} />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-red-800">Error al enviar</h3>
              <p className="text-red-600 text-sm">{error}</p>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setError('')}
              className="text-red-700 border-red-300 hover:bg-red-50"
            >
              Cerrar
            </Button>
          </div>
        )}

        {/* Contact Form Card */}
        <Card className="shadow-2xl bg-white/80 backdrop-blur-sm border-white/50">
          <CardContent className="p-8 space-y-6">
            
            {/* Section Title */}
            <div className="text-center mb-6">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-2">
                Envíanos un mensaje
              </h2>
              <p className="text-slate-600">Completa el formulario y nos pondremos en contacto contigo</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-slate-700">
                  Nombre
                </label>
                <Input 
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Ej. Juan Pérez" 
                  className="w-full border-slate-300 focus:border-emerald-400 focus:ring-emerald-400 transition-colors"
                  disabled={isSubmitting}
                  required
                />
              </div>

              {/* Email Field */}
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-slate-700">
                  Correo Electrónico
                </label>
                <Input 
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Ej. juan@correo.com" 
                  className="w-full border-slate-300 focus:border-emerald-400 focus:ring-emerald-400 transition-colors"
                  disabled={isSubmitting}
                  required
                />
              </div>

              {/* Message Field */}
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-slate-700">
                  Mensaje
                </label>
                <Textarea 
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Escribe aquí tu mensaje..." 
                  className="h-32 w-full resize-none border-slate-300 focus:border-emerald-400 focus:ring-emerald-400 transition-colors"
                  disabled={isSubmitting}
                  required
                />
              </div>

              {/* Submit Button */}
              <Button 
                type="submit"
                size="lg" 
                className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-medium transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Enviando...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" /> 
                    Enviar Mensaje
                  </>
                )}
              </Button>

              {/* Información de simulación */}
              <div className="text-center pt-4 border-t border-slate-200">
                <p className="text-xs text-slate-500">
                </p>
              </div>
            </form>

          </CardContent>
        </Card>

        {/* Footer decorativo */}
        <div className="text-center mt-12 pt-8 border-t border-white/30">
          <p className="text-slate-600 text-sm">
            Tu opinión es muy importante para nosotros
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
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-blob { animation: blob 7s infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
        .animation-delay-6000 { animation-delay: 6s; }
        .animate-fade-in { animation: fade-in 0.3s ease-out; }
      `}</style>
    </div>
  )
}