import { useState } from 'react'
import { Phone, Mail, MapPin, Clock, Send, MessageCircle } from 'lucide-react'

export default function Contato() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 5000)
  }

  return (
    <main className="pt-24 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
            Entre em Contato
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Agende sua consulta ou tire suas dúvidas. Estamos prontos para atender você.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="nome" className="block text-sm font-medium text-slate-700 mb-1">
                    Nome
                  </label>
                  <input
                    id="nome"
                    type="text"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition"
                    placeholder="Seu nome"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">
                    E-mail
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition"
                    placeholder="seu@email.com"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="telefone" className="block text-sm font-medium text-slate-700 mb-1">
                  Telefone
                </label>
                <input
                  id="telefone"
                  type="tel"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition"
                  placeholder="(11) 99999-9999"
                />
              </div>
              <div>
                <label htmlFor="mensagem" className="block text-sm font-medium text-slate-700 mb-1">
                  Mensagem
                </label>
                <textarea
                  id="mensagem"
                  rows={4}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition resize-none"
                  placeholder="Conte-nos como podemos ajudar..."
                />
              </div>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 transition shadow-lg"
              >
                <Send size={18} />
                {sent ? 'Mensagem enviada!' : 'Enviar Mensagem'}
              </button>
            </form>
          </div>

          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
              <h3 className="text-lg font-semibold text-slate-800 mb-4">Informações de Contato</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin size={20} className="mt-0.5 shrink-0 text-primary-600" />
                  <div>
                    <p className="font-medium text-slate-800">Endereço</p>
                    <p className="text-sm text-slate-500">Av. 15 de Novembro, 184 - Sala 2, Centro, Ferraz de Vasconcelos - SP</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone size={20} className="mt-0.5 shrink-0 text-primary-600" />
                  <div>
                    <p className="font-medium text-slate-800">Telefone</p>
                    <a href="tel:+5511952330063" className="text-sm text-primary-600 hover:underline">
                      (11) 95233-0063
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail size={20} className="mt-0.5 shrink-0 text-primary-600" />
                  <div>
                    <p className="font-medium text-slate-800">E-mail</p>
                    <a href="mailto:contato@drapalomaanjos.com.br" className="text-sm text-primary-600 hover:underline">
                      contato@drapalomaanjos.com.br
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock size={20} className="mt-0.5 shrink-0 text-primary-600" />
                  <div>
                    <p className="font-medium text-slate-800">Horários</p>
                    <p className="text-sm text-slate-500">Seg-Sex: 09h - 19h | Sáb: 09h - 16h</p>
                  </div>
                </li>
              </ul>
            </div>

            <a
              href="https://wa.me/5511952330063?text=Olá!%20Gostaria%20de%20agendar%20uma%20consulta."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-8 py-4 bg-green-500 text-white font-semibold rounded-xl hover:bg-green-600 transition shadow-lg"
            >
              <MessageCircle size={20} />
              Fale pelo WhatsApp
            </a>

            <div className="rounded-2xl overflow-hidden border border-slate-200 h-64">
              <iframe
                title="Localização"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.197586644564!2d-46.366030099999996!3d-23.541704!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce654b20ced7a1%3A0x176a568541f31e9d!2sDra%20Paloma%20Anjos%20-%20DENTISTA!5e0!3m2!1spt-BR!2sbr!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
