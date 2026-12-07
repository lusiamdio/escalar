import React, { useState } from 'react';
import { SERVICES } from '../data/escalarData';
import { ServiceItem } from '../types';
import {
  UserCheck,
  GraduationCap,
  TrendingUp,
  Briefcase,
  FileText,
  Compass,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

interface ServicesSectionProps {
  onOpenProposalModal: (serviceId?: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onOpenProposalModal,
}) => {
  const [expandedServiceId, setExpandedServiceId] = useState<string | null>(null);

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'UserCheck':
        return <UserCheck className="w-5 h-5 text-[#e8c468]" />;
      case 'GraduationCap':
        return <GraduationCap className="w-5 h-5 text-[#e8c468]" />;
      case 'TrendingUp':
        return <TrendingUp className="w-5 h-5 text-[#e8c468]" />;
      case 'Briefcase':
        return <Briefcase className="w-5 h-5 text-[#e8c468]" />;
      case 'FileText':
        return <FileText className="w-5 h-5 text-[#e8c468]" />;
      case 'Compass':
        return <Compass className="w-5 h-5 text-[#e8c468]" />;
      default:
        return <Briefcase className="w-5 h-5 text-[#e8c468]" />;
    }
  };

  const toggleExpand = (id: string) => {
    setExpandedServiceId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="servicos" className="py-[110px] bg-[#060f1e] text-[#f6f1e6]">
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
              Nossos Serviços
            </span>
          </div>
          <h2 className="font-serif text-[2.2rem] sm:text-[2.7rem] text-[#fbf8f1] font-normal mt-3">
            Talento transformado em estratégia
          </h2>
          <p className="text-[#aab4c4] text-[1.04rem] mt-4 font-sans">
            Na Escalar, transformamos talento em estratégia e pessoas em resultados sustentáveis.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1px] bg-white/10 border border-white/10 mb-14">
          {SERVICES.map((srv: ServiceItem) => {
            const isExpanded = expandedServiceId === srv.id;

            return (
              <div
                key={srv.id}
                className="bg-[#060f1e] hover:bg-[#0a1f3d] p-[38px_34px] transition-colors duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Icon Badge */}
                  <div className="w-[44px] h-[44px] mb-5 rounded-full border border-[#c9a227] flex items-center justify-center">
                    {getServiceIcon(srv.iconName)}
                  </div>

                  <h3 className="font-serif text-[1.2rem] font-medium text-[#fbf8f1] mb-3">
                    {srv.title}
                  </h3>

                  <p className="text-[#9aa7ba] text-[0.92rem] leading-relaxed mb-4 font-sans">
                    {srv.description}
                  </p>

                  {/* Expandable Deliverables */}
                  <button
                    onClick={() => toggleExpand(srv.id)}
                    className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#e8c468] hover:text-white py-2 border-t border-white/10 w-full transition-colors cursor-pointer"
                  >
                    <span>{isExpanded ? 'Ocultar O Que Inclui' : 'Ver Entregáveis Incluídos'}</span>
                    {isExpanded ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="mt-3 pt-3 border-t border-white/10 space-y-2 animate-fadeIn">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-white/50">
                        Entregáveis Principais:
                      </p>
                      {srv.deliverables.map((del, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-[#c7d0dd] font-sans">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#e8c468] flex-shrink-0 mt-0.5" />
                          <span>{del}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Card Action Button */}
                <div className="mt-6 pt-4 border-t border-white/10">
                  <button
                    onClick={() => onOpenProposalModal(srv.id)}
                    className="btn-gold w-full py-2.5 px-4 text-xs font-bold uppercase tracking-wider rounded-sm flex items-center justify-center gap-2 cursor-pointer shadow"
                  >
                    <span>Solicitar Proposta</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

