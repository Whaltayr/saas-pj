import { ArrowRight } from 'lucide-react';

export function Hero() {
  return (
    <section className="rrelative flex flex-col items-center justify-center pt-24 pb-32 text-center">
      
      {/* 💥 Truque Senior: Background Glow Effect (Fundo) */}
      {/* O -z-10 coloca este div atrás do conteúdo, criando um brilho suave. */}
      
     <div className="pointer-events-none absolute inset-0 flex justify-center">
    <div className="mt-[-100px] w-[800px] h-[500px] bg-purple-600/20 rounded-full blur-[150px]" />
  </div>

      <div className="relative z-10 space-y-6 max-w-4xl px-4">
        
        {/* 1. Badge (Destacando uma novidade) */}
        <a href="#" className="inline-flex items-center space-x-2 px-3 py-1 text-xs font-medium bg-white/5 border border-white/10 rounded-full text-purple-300 hover:border-purple-500/50 transition-colors">
          Nova Atualização v4.0
          <ArrowRight className="w-4 h-4 ml-1" />
        </a>
        
        {/* 2. Título Principal (Onde a magia do gradiente acontece) */}
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter ">
          Construa o futuro <br />
          {/* text-transparent + bg-clip-text + bg-gradient-to-r = Texto Colorido */}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
            sem limites
          </span>
        </h1>
        
        {/* 3. Subtítulo */}
        <p className="text-xl text-slate-400 max-w-2xl mx-auto pt-4">
          O Nexus transforma a complexidade em clareza, permitindo que seu time
          se concentre apenas no que realmente importa.
        </p>

        {/* 4. Botões de Ação */}
        <div className="flex gap-4 justify-center pt-8">
          <button className="px-8 py-3 bg-purple-600 text-white font-semibold rounded-xl text-lg hover:bg-purple-700 transition-all shadow-xl shadow-purple-900/50">
            Começar Agora
          </button>
          <button className="px-8 py-3 bg-white/5 border border-white/20 text-slate-300 rounded-xl text-lg hover:bg-white/10 transition-colors">
            Falar com Vendas
          </button>
        </div>

      </div>
    </section>
  );
}