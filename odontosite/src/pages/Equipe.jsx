import { equipe } from '../data/equipe'

export default function Equipe() {
  return (
    <main className="pt-24 pb-20 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
            Nossa Equipe
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Conheça os profissionais que fazem da OdontoVida uma referência em odontologia.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {equipe.map(({ nome, especialidade, descricao, foto }) => (
            <div
              key={nome}
              className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition text-center"
            >
              <img
                src={foto}
                alt={nome}
                className="w-24 h-24 rounded-full object-cover mx-auto mb-4 ring-4 ring-primary-100"
              />
              <h3 className="text-lg font-semibold text-slate-800">{nome}</h3>
              <p className="text-sm text-primary-600 font-medium mb-3">{especialidade}</p>
              <p className="text-sm text-slate-500 leading-relaxed">{descricao}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
