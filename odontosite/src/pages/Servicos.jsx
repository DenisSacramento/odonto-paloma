import { servicos } from '../data/servicos'

export default function Servicos() {
  return (
    <main className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
            Nossos Serviços
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Oferecemos uma gama completa de tratamentos odontológicos para cuidar do seu sorriso.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicos.map(({ titulo, descricao, icon: Icon }) => (
            <div
              key={titulo}
              className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-primary-200 hover:shadow-md transition group"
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
    </main>
  )
}
