import React from 'react';
import { COMPANY_INFO } from '../data/escalarData';

export const AboutSection: React.FC = () => {
  return (
    <>
      {/* SOBRE NÓS */}
      <section id="sobre" className="py-[110px] bg-[#fbf8f1] text-[#141c26]">
        <div className="max-w-[1180px] mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[64px] items-start">
            
            {/* Left Column: Text & Values */}
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="inline-flex items-end gap-1">
                  <span className="chev-span chev-span-1"></span>
                  <span className="chev-span chev-span-2"></span>
                  <span className="chev-span chev-span-3"></span>
                </div>
                <span className="font-sans font-bold text-[0.72rem] uppercase tracking-[0.22em] text-[#b3872a]">
                  Sobre Nós
                </span>
              </div>

              <h2 className="font-serif text-[2.2rem] sm:text-[2.5rem] leading-[1.15] text-[#0a1f3d] mt-4 font-normal">
                Elevamos pessoas. Fortalecemos organizações.
              </h2>

              <p className="font-sans text-[1.06rem] text-[#4d5a6b] mt-6 leading-relaxed">
                A Escalar é uma empresa angolana especializada em Consultoria em Gestão de Recursos Humanos. Apoiamos organizações a potencializar o seu maior activo: as pessoas.
              </p>
              <p className="font-sans text-[1.06rem] text-[#4d5a6b] mt-4 leading-relaxed">
                Com uma abordagem estratégica e personalizada, ajudamos empresas a atrair, desenvolver e reter talentos, promovendo culturas organizacionais saudáveis e resultados sustentáveis.
              </p>

              {/* Values Row */}
              <div className="mt-11 grid grid-cols-2 sm:grid-cols-5 gap-7">
                <div className="border-t-2 border-[#141c26]/10 pt-4">
                  <strong className="font-serif block text-[#0a1f3d] text-[0.98rem] font-semibold mb-1">Integridade</strong>
                  <span className="text-[0.82rem] text-[#8996a6] block leading-tight">Base de cada relação</span>
                </div>
                <div className="border-t-2 border-[#141c26]/10 pt-4">
                  <strong className="font-serif block text-[#0a1f3d] text-[0.98rem] font-semibold mb-1">Respeito</strong>
                  <span className="text-[0.82rem] text-[#8996a6] block leading-tight">No centro de tudo</span>
                </div>
                <div className="border-t-2 border-[#141c26]/10 pt-4">
                  <strong className="font-serif block text-[#0a1f3d] text-[0.98rem] font-semibold mb-1">Inovação</strong>
                  <span className="text-[0.82rem] text-[#8996a6] block leading-tight">Soluções actuais</span>
                </div>
                <div className="border-t-2 border-[#141c26]/10 pt-4">
                  <strong className="font-serif block text-[#0a1f3d] text-[0.98rem] font-semibold mb-1">Excelência</strong>
                  <span className="text-[0.82rem] text-[#8996a6] block leading-tight">Padrão de trabalho</span>
                </div>
                <div className="border-t-2 border-[#141c26]/10 pt-4">
                  <strong className="font-serif block text-[#0a1f3d] text-[0.98rem] font-semibold mb-1">Compromisso</strong>
                  <span className="text-[0.82rem] text-[#8996a6] block leading-tight">Com cada cliente</span>
                </div>
              </div>
            </div>

            {/* Right Column: Mission Card */}
            <div className="bg-[#0a1f3d] text-[#f6f1e6] p-9 sm:p-10 rounded-sm relative overflow-hidden shadow-xl">
              <div className="absolute top-0 right-0 w-[120px] h-[120px] bg-gradient-to-br from-[#dbb84a] to-transparent opacity-25" />
              
              <span className="font-sans font-bold text-[0.72rem] uppercase tracking-[0.22em] text-[#e8c468] block mb-4">
                A Nossa Missão
              </span>

              <p className="font-serif text-2xl sm:text-[1.35rem] font-normal leading-[1.45] text-[#f4f1e6] relative z-10">
                “Transformar a gestão de pessoas em vantagem competitiva para os nossos clientes, impulsionando o crescimento e o sucesso das organizações.”
              </p>

              <div className="mt-8 pt-6 border-t border-white/10 text-xs text-[#9aa7ba]">
                {COMPANY_INFO.promise}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* O QUE NOS TORNA ÚNICOS */}
      <section className="py-[80px] bg-[#f6f1e6] text-[#141c26]">
        <div className="max-w-[1180px] mx-auto px-6 sm:px-8">
          <div className="max-w-[640px] mb-12">
            <div className="flex items-center gap-3 mb-2">
              <div className="inline-flex items-end gap-1">
                <span className="chev-span chev-span-1"></span>
                <span className="chev-span chev-span-2"></span>
                <span className="chev-span chev-span-3"></span>
              </div>
              <span className="font-sans font-bold text-[0.72rem] uppercase tracking-[0.22em] text-[#b3872a]">
                Diferenciais
              </span>
            </div>
            <h2 className="font-serif text-[2.2rem] sm:text-[2.7rem] text-[#0a1f3d] font-normal">
              O que nos torna únicos
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[1px] bg-[rgba(20,28,38,0.1)] border border-[rgba(20,28,38,0.1)]">
            <div className="bg-[#fbf8f1] p-8">
              <span className="font-serif italic text-[#c9a227] text-[1.6rem] block mb-3.5">01</span>
              <strong className="block text-[#0a1f3d] font-serif font-semibold text-[1.08rem] mb-2.5">Foco em resultados</strong>
              <p className="text-[#4d5a6b] text-[0.95rem] leading-relaxed">Soluções práticas e resultados mensuráveis para cada organização.</p>
            </div>

            <div className="bg-[#fbf8f1] p-8">
              <span className="font-serif italic text-[#c9a227] text-[1.6rem] block mb-3.5">02</span>
              <strong className="block text-[#0a1f3d] font-serif font-semibold text-[1.08rem] mb-2.5">Consultores experientes</strong>
              <p className="text-[#4d5a6b] text-[0.95rem] leading-relaxed">Uma equipa experiente, comprometida e próxima do cliente.</p>
            </div>

            <div className="bg-[#fbf8f1] p-8">
              <span className="font-serif italic text-[#c9a227] text-[1.6rem] block mb-3.5">03</span>
              <strong className="block text-[#0a1f3d] font-serif font-semibold text-[1.08rem] mb-2.5">Parcerias de confiança</strong>
              <p className="text-[#4d5a6b] text-[0.95rem] leading-relaxed">Relacionamentos duradouros construídos com transparência.</p>
            </div>

            <div className="bg-[#fbf8f1] p-8">
              <span className="font-serif italic text-[#c9a227] text-[1.6rem] block mb-3.5">04</span>
              <strong className="block text-[#0a1f3d] font-serif font-semibold text-[1.08rem] mb-2.5">Ética e inovação</strong>
              <p className="text-[#4d5a6b] text-[0.95rem] leading-relaxed">Compromisso com ética, inovação e excelência em cada projecto.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

