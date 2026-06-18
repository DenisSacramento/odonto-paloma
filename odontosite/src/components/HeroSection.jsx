import { Link } from 'react-router-dom'
import { Calendar } from 'lucide-react'

export default function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-dental-700 text-white overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1920&q=80')] bg-cover bg-center opacity-20" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-44">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Implantes & Lentes{' '}
            <span className="text-primary-200">Dentais</span>
          </h1>
          <p className="text-lg md:text-xl text-primary-100 mb-8 leading-relaxed">
            Atendimento odontológico humanizado com foco em implantes dentários e lentes de contato dental.
            Planejamento personalizado, técnicas modernas e materiais de alta qualidade para devolver saúde, função e estética ao seu sorriso.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/contato"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-primary-700 font-semibold rounded-xl hover:bg-primary-50 transition shadow-lg"
            >
              <Calendar size={20} />
              Agende sua Consulta
            </Link>
            <Link
              to="/servicos"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition border border-white/20"
            >
              Nossos Serviços
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
