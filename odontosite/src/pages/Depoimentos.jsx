import { Star } from 'lucide-react'
import { depoimentos } from '../data/depoimentos'

export default function Depoimentos() {
  return (
    <main className="pt-24 pb-20 min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
            Depoimentos
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Veja o que nossos pacientes falam sobre a experiência na OdontoVida.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {depoimentos.map((dep, i) => (
            <div key={i} className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex items-center gap-1 mb-3">
                {Array.from({ length: dep.nota }).map((_, j) => (
                  <Star key={j} size={16} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                &ldquo;{dep.texto}&rdquo;
              </p>
              <p className="font-semibold text-slate-800 text-sm">— {dep.nome}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
