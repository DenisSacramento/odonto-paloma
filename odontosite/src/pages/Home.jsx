import { Link } from 'react-router-dom'
import { Shield, Smile, Heart, Clock, Star } from 'lucide-react'
import HeroSection from '../components/HeroSection'
import { depoimentos } from '../data/depoimentos'

const diferenciais = [
  {
    icon: Shield,
    titulo: 'Tecnologia de Ponta',
    descricao: 'Equipamentos modernos para diagnósticos precisos e tratamentos eficientes.',
  },
  {
    icon: Smile,
    titulo: 'Equipe Especializada',
    descricao: 'Profissionais qualificados e atualizados com as melhores técnicas.',
  },
  {
    icon: Heart,
    titulo: 'Atendimento Humanizado',
    descricao: 'Cuidado e carinho em cada atendimento para sua melhor experiência.',
  },
  {
    icon: Clock,
    titulo: 'Horários Flexíveis',
    descricao: 'Agendamento conveniente, incluindo horários especiais e emergências.',
  },
]

export default function Home() {
  return (
    <>
      <HeroSection />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
              Por que escolher a Dra. Paloma Anjos?
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              Oferecemos o que há de melhor em odontologia para você e sua família.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {diferenciais.map(({ icon: Icon, titulo, descricao }) => (
              <div
                key={titulo}
                className="group p-6 rounded-2xl bg-slate-50 hover:bg-primary-50 border border-slate-200 hover:border-primary-200 transition text-center"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary-100 text-primary-600 group-hover:bg-primary-200 transition mb-4">
                  <Icon size={24} />
                </div>
                <h3 className="text-lg font-semibold text-slate-800 mb-2">{titulo}</h3>
                <p className="text-sm text-slate-500">{descricao}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
              O que nossos pacientes dizem
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              A satisfação dos nossos pacientes é o nosso maior reconhecimento.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {depoimentos.slice(0, 3).map((dep, i) => (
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
          <div className="text-center mt-8">
            <Link
              to="/depoimentos"
              className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium transition"
            >
              Ver todos os depoimentos &rarr;
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
