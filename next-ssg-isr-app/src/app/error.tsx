'use client'

import { useEffect } from 'react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('🔥 Error capturado:', error)
    // Opcional: Enviar a un servicio de monitoreo
    // logErrorToService(error)
  }, [error])

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl p-8 text-center space-y-6">
        <div className="flex justify-center">
          <div className="bg-red-100 p-4 rounded-full animate-pulse">
            <span className="text-6xl">⚠️</span>
          </div>
        </div>
        
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-gray-900">
            ¡Oops! Algo salió mal
          </h1>
          <p className="text-gray-600">
            No te preocupes, estos errores pasan. Vamos a intentarlo de nuevo.
          </p>
        </div>

        {error.digest && (
          <div className="bg-gray-100 rounded-lg p-3">
            <p className="text-xs text-gray-500 font-mono">
              Error ID: {error.digest}
            </p>
          </div>
        )}

        <button
          onClick={() => reset()}
          className="w-full bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-105"
        >
          <span className="text-xl">🔄</span>
          Intentar nuevamente
        </button>

        <p className="text-sm text-gray-500">
          Si el problema persiste, contáctanos
        </p>
      </div>
    </div>
  )
}