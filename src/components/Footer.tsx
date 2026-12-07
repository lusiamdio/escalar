import React from 'react';
import { EscalarLogo } from './EscalarLogo';
import { COMPANY_INFO, SERVICES, CLIENT_SEGMENTS } from '../data/escalarData';
import { Phone, Mail, Globe, MapPin, ArrowUp } from 'lucide-react';

interface FooterProps {
  onOpenProposalModal: (serviceId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenProposalModal }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#030914] text-[#aab4c4] border-t border-white/10 pt-16 pb-12">
      
      {/* Top Banner Call to Action */}
      <div className="max-w-[1180px] mx-auto px-6 sm:px-8 pb-12 border-b border-white/10 mb-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-[#060f1e] p-8 border border-white/10 rounded-sm">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#b3872a]">
              Transforme a Sua Equipa
            </span>
            <h3 className="font-serif text-[1.6rem] text-[#fbf8f1] mt-1">
              Pronto para elevar o potencial da sua organização?
            </h3>
            <p className="text-xs sm:text-sm text-[#9aa7ba] mt-2 font-sans">
              Fale diretamente com os nossos consultores especializados em Recursos Humanos em Angola.
            </p>
          </div>

          <button
            onClick={() => onOpenProposalModal()}
            className="btn-gold flex-shrink-0 px-8 py-3.5 text-xs font-bold uppercase tracking-widest rounded-sm cursor-pointer shadow-lg"
          >
            Solicitar Proposta
          </button>
        </div>
      </div>

      <div className="max-w-[1180px] mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-4 space-y-3">
            <EscalarLogo variant="light" className="h-10" />
            <p className="text-xs text-[#8996a6] leading-relaxed pt-2 font-sans">
              {COMPANY_INFO.aboutText}
            </p>
            <div className="pt-2 text-xs font-serif italic text-[#e8c468]">
              &quot;{COMPANY_INFO.sloganFooter}&quot;
            </div>
          </div>

          {/* Col 2: Services Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#b3872a]">
              Nossos Serviços
            </h4>
            <ul className="space-y-2 text-xs font-sans">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <button
                    onClick={() => onOpenProposalModal(s.id)}
                    className="text-[#8996a6] hover:text-[#e8c468] transition-colors text-left cursor-pointer"
                  >
                    • {s.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Sectors Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#b3872a]">
              Segmentos
            </h4>
            <ul className="space-y-2 text-xs text-[#8996a6] font-sans">
              {CLIENT_SEGMENTS.slice(0, 6).map((c) => (
                <li key={c.id}>• {c.title}</li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contacts */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#b3872a]">
              Contactos Oficiais
            </h4>
            <div className="space-y-2.5 text-xs text-[#8996a6] font-sans">
              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="flex items-center gap-2 hover:text-[#e8c468] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#b3872a]" />
                <span>{COMPANY_INFO.phoneFormatted}</span>
              </a>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-center gap-2 hover:text-[#e8c468] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#b3872a]" />
                <span>{COMPANY_INFO.email}</span>
              </a>
              <div className="flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 text-[#b3872a]" />
                <span>{COMPANY_INFO.website}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#b3872a]" />
                <span>{COMPANY_INFO.address}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6a788a] font-sans">
          <p>© 2026 Escalar - Consultoria em Gestão de Recursos Humanos. Todos os direitos reservados.</p>
          
          <div className="flex items-center gap-6">
            <span className="text-[#b3872a] font-bold">🇦🇴 Luanda, Angola</span>
            <button
              onClick={scrollToTop}
              className="p-2 px-3 rounded-sm bg-white/5 border border-white/10 hover:border-[#b3872a] text-[#fbf8f1] hover:text-[#e8c468] transition-colors flex items-center gap-1 cursor-pointer text-[10px] uppercase font-bold tracking-wider"
              title="Voltar ao topo"
            >
              <span>Topo</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};

