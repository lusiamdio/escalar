import React from 'react';
import { COMPANY_INFO } from '../data/escalarData';
import { ArrowRight } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import escalarLogo from '../assets/images/escalar_logo-DHptSvvm.png';

interface HeroProps {
  onOpenProposalModal: (serviceId?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenProposalModal }) => {
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.phoneRaw}?text=${encodeURIComponent(
    'Olá! Vim através do site da Escalar e gostaria de saber mais sobre a consultoria em Gestão de Recursos Humanos.'
  )}`;

  return (
    <section className="relative bg-[#060f1e] pt-36 pb-20 overflow-hidden text-white">
      <div className="max-w-[1180px] mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Hero Copy Column */}
          <div className="lg:col-span-7 flex flex-col justify-center py-4 relative z-10">
            
            {/* Eyebrow Row */}
            <div className="flex items-center gap-3 mb-4">
              <div className="inline-flex items-end gap-1">
                <span className="chev-span chev-span-1"></span>
                <span className="chev-span chev-span-2"></span>
                <span className="chev-span chev-span-3"></span>
              </div>
              <span className="font-sans font-bold text-xs uppercase tracking-[0.22em] text-[#b3872a]">
                Consultoria em Gestão de Recursos Humanos
              </span>
            </div>

            {/* H1 Heading */}
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[3.8rem] leading-[1.08] font-normal text-[#fbf8f1] mb-6">
              Pessoas alinhadas.<br />
              Negócios que <em className="not-italic text-gold-gradient font-serif italic">escalam</em>.
            </h1>

            {/* Lede Text */}
            <p className="font-sans text-base sm:text-lg text-[#c7d0dd] max-w-[500px] leading-relaxed mb-8">
              A Escalar é uma empresa angolana especializada em Consultoria em Gestão de Recursos Humanos. Apoiamos organizações a potencializar o seu maior activo: as pessoas.
            </p>

            {/* Hero Actions */}
            <div className="flex flex-wrap items-center gap-4 mb-12">
              <a
                href="#contacto"
                className="btn-gold px-7 py-3.5 text-xs font-bold uppercase tracking-wider rounded-sm flex items-center gap-2 cursor-pointer shadow-lg"
              >
                <span>Vamos Escalar Juntos</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#servicos"
                className="btn-ghost px-7 py-3.5 text-xs font-bold uppercase tracking-wider rounded-sm"
              >
                Nossos Serviços
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-emerald-300 bg-emerald-950/60 border border-emerald-500/40 rounded-sm hover:bg-emerald-900 transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp</span>
              </a>
            </div>

            {/* Hero Stats */}
            <div className="grid grid-cols-3 gap-4 pt-7 border-t border-white/15 max-w-[520px]">
              <div className="pr-2">
                <strong className="font-serif text-2xl sm:text-3xl text-[#e8c468] font-medium block">10+</strong>
                <span className="text-[12px] text-[#9aa7ba] leading-tight block mt-1">Anos de experiência em consultoria de RH</span>
              </div>
              <div className="pr-2">
                <strong className="font-serif text-2xl sm:text-3xl text-[#e8c468] font-medium block">6</strong>
                <span className="text-[12px] text-[#9aa7ba] leading-tight block mt-1">Áreas de intervenção em gestão de pessoas</span>
              </div>
              <div>
                <strong className="font-serif text-2xl sm:text-3xl text-[#e8c468] font-medium block">8</strong>
                <span className="text-[12px] text-[#9aa7ba] leading-tight block mt-1">Tipos de sector atendidos em Angola</span>
              </div>
            </div>

          </div>

          {/* Hero Media Column */}
          <div className="lg:col-span-5 relative min-h-[380px] lg:min-h-[520px] flex items-center justify-center">
            <div className="relative w-full h-full min-h-[380px] rounded-xl overflow-hidden border border-[#d4af37]/40 shadow-2xl bg-white flex items-center justify-center p-8 sm:p-12 group">
              <img
                src={escalarLogo}
                alt="Escalar Logo"
                className="max-h-[340px] sm:max-h-[400px] w-auto max-w-full object-contain filter drop-shadow-md transition-transform duration-500 group-hover:scale-105 z-10"
                referrerPolicy="no-referrer"
              />
              
              {/* Bottom Stair Accents */}
              <div className="absolute left-6 bottom-6 flex items-end gap-1.5 opacity-90 z-10 pointer-events-none">
                <i className="block w-2.5 bg-gradient-to-b from-[#b3872a] to-[#0a1f3d] h-[26px] [clip-path:polygon(0_0,60%_0,100%_50%,60%_100%,0_100%,40%_50%)]" />
                <i className="block w-2.5 bg-gradient-to-b from-[#b3872a] to-[#0a1f3d] h-[42px] [clip-path:polygon(0_0,60%_0,100%_50%,60%_100%,0_100%,40%_50%)]" />
                <i className="block w-2.5 bg-gradient-to-b from-[#b3872a] to-[#0a1f3d] h-[58px] [clip-path:polygon(0_0,60%_0,100%_50%,60%_100%,0_100%,40%_50%)]" />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

