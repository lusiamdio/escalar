import React from 'react';
import { CLIENT_SEGMENTS, COMPANY_INFO } from '../data/escalarData';
import { ArrowRight } from 'lucide-react';

interface ClientsSectionProps {
  onOpenProposalModal: (serviceId?: string) => void;
}

export const ClientsSection: React.FC<ClientsSectionProps> = ({
  onOpenProposalModal,
}) => {
  return (
    <section id="clientes" className="py-[110px] bg-[#fbf8f1] text-[#141c26]">
      <div className="max-w-[1180px] mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="max-w-[640px] mb-14">
          <div className="flex items-center gap-3 mb-2">
            <div className="inline-flex items-end gap-1">
              <span className="chev-span chev-span-1"></span>
              <span className="chev-span chev-span-2"></span>
              <span className="chev-span chev-span-3"></span>
            </div>
            <span className="font-sans font-bold text-[0.72rem] uppercase tracking-[0.22em] text-[#b3872a]">
              Trabalhamos com Diversos Tipos de Clientes
            </span>
          </div>
          <h2 className="font-serif text-[2.2rem] sm:text-[2.7rem] text-[#0a1f3d] font-normal mt-3">
            Seu negócio, nossa prioridade
          </h2>
          <p className="text-[#4d5a6b] text-[1.04rem] mt-4 font-sans">
            Na Escalar, acreditamos que cada organização é única. Por isso, oferecemos soluções personalizadas em Recursos Humanos para diferentes segmentos e realidades.
          </p>
        </div>

        {/* Clients Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[2px] bg-[rgba(20,28,38,0.1)] border border-[rgba(20,28,38,0.1)]">
          {CLIENT_SEGMENTS.map((cli) => (
            <div key={cli.id} className="bg-[#fbf8f1] p-[30px_22px] flex flex-col justify-between">
              <div>
                <strong className="block font-serif text-[#0a1f3d] font-semibold text-[1rem] mb-2">
                  {cli.title}
                </strong>
                <span className="text-[0.85rem] text-[#8996a6] block leading-relaxed font-sans">
                  {cli.description}
                </span>
              </div>
              <button
                onClick={() => onOpenProposalModal()}
                className="mt-4 text-[11px] font-bold text-[#b3872a] hover:text-[#0a1f3d] uppercase tracking-wider flex items-center gap-1 cursor-pointer transition-colors"
              >
                <span>Saber Mais</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>

        {/* Bottom Tag Banner */}
        <div className="mt-10 flex flex-col sm:flex-row items-center gap-4 bg-[#0a1f3d] text-[#f4e6bb] p-[22px_30px] rounded-sm shadow-xl">
          <div className="inline-flex items-end gap-1 flex-shrink-0">
            <span className="chev-span chev-span-1"></span>
            <span className="chev-span chev-span-2"></span>
            <span className="chev-span chev-span-3"></span>
          </div>
          <p className="font-serif text-[1.15rem] text-[#fbf8f1] leading-snug">
            Independentemente do tamanho ou do sector, estamos prontos para impulsionar <strong className="text-[#e8c468] font-semibold">o potencial humano</strong> da sua organização.
          </p>
        </div>

      </div>
    </section>
  );
};

