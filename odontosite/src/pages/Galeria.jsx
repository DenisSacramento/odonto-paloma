import { useState } from 'react'
import { X } from 'lucide-react'
import { galeria } from '../data/galeria'

export default function Galeria() {
  const [selected, setSelected] = useState(null)

  return (
    <main className="pt-24 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
            Galeria de Resultados
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Veja alguns dos resultados que já transformamos. Antes e depois dos nossos tratamentos.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galeria.map((item, i) => (
            <button
              key={i}
              onClick={() => setSelected(i)}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 hover:shadow-lg transition"
            >
              <div className="grid grid-cols-2">
                <div className="relative">
                  <img
                    src={item.antes}
                    alt={`Antes - ${item.titulo}`}
                    className="w-full h-48 object-cover"
                  />
                  <span className="absolute bottom-2 left-2 px-2 py-1 bg-black/60 text-white text-xs rounded">
                    Antes
                  </span>
                </div>
                <div className="relative">
                  <img
                    src={item.depois}
                    alt={`Depois - ${item.titulo}`}
                    className="w-full h-48 object-cover"
                  />
                  <span className="absolute bottom-2 right-2 px-2 py-1 bg-primary-600/80 text-white text-xs rounded">
                    Depois
                  </span>
                </div>
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition flex items-center justify-center">
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-white/90 text-slate-800 text-xs font-medium rounded-full opacity-0 group-hover:opacity-100 transition">
                  {item.titulo}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selected !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <button
            onClick={() => setSelected(null)}
            className="absolute top-4 right-4 text-white hover:text-slate-300 transition"
            aria-label="Fechar"
          >
            <X size={32} />
          </button>
          <div
            className="max-w-3xl w-full bg-white rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid grid-cols-2">
              <div>
                <img
                  src={galeria[selected].antes}
                  alt="Antes"
                  className="w-full h-72 object-cover"
                />
                <p className="text-center text-sm font-medium text-slate-500 py-2 bg-slate-100">Antes</p>
              </div>
              <div>
                <img
                  src={galeria[selected].depois}
                  alt="Depois"
                  className="w-full h-72 object-cover"
                />
                <p className="text-center text-sm font-medium text-primary-600 py-2 bg-primary-50">Depois</p>
              </div>
            </div>
            <div className="p-4 text-center">
              <p className="font-semibold text-slate-800">{galeria[selected].titulo}</p>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
