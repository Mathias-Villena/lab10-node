'use client'

import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full text-center space-y-8">
        {/* Ilustración 404 */}
        <div className="relative">
          <h1 className="text-[12rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 leading-none animate-pulse">
            404
          </h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-8xl opacity-50">🔍</span>
          </div>
        </div>

        {/* Contenido */}
        <div className="space-y-4">
          <h2 className="text-4xl font-bold text-gray-900">
            ¡Página no encontrada!
          </h2>
          <p className="text-xl text-gray-600 max-w-md mx-auto">
            Parece que esta página decidió tomarse unas vacaciones. 
            No pudimos encontrar lo que buscabas.
          </p>
        </div>

        {/* Acciones */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
          <Link
            href="/"
            className="group flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold py-3 px-8 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            <span className="text-xl group-hover:rotate-12 transition-transform inline-block">🏠</span>
            Volver al inicio
          </Link>
          
          <button
            onClick={() => window.history.back()}
            className="flex items-center gap-2 bg-white hover:bg-gray-50 text-gray-700 font-semibold py-3 px-8 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg border-2 border-gray-200"
          >
            <span className="text-xl">←</span>
            Regresar
          </button>
        </div>

        {/* Sugerencias */}
        <div className="pt-8 text-sm text-gray-500">
          <p>¿Necesitas ayuda? Intenta:</p>
          <div className="flex flex-wrap gap-2 justify-center mt-2">
            <Link href="/" className="text-purple-600 hover:text-purple-700 underline">
              Inicio
            </Link>
            <span>•</span>
            <Link href="/about" className="text-purple-600 hover:text-purple-700 underline">
              Sobre nosotros
            </Link>
            <span>•</span>
            <Link href="/contact" className="text-purple-600 hover:text-purple-700 underline">
              Contacto
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}