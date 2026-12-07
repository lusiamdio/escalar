import React, { useState, useEffect } from 'react';
import { EscalarLogo } from './EscalarLogo';
import { COMPANY_INFO } from '../data/escalarData';
import { Phone, Menu, X, ArrowRight } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HeaderProps {
  onOpenProposalModal: (serviceId?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenProposalModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Sobre Nós', href: '#sobre' },
    { label: 'Serviços', href: '#servicos' },
    { label: 'Clientes', href: '#clientes' },
    { label: 'Equipa', href: '#equipa' },
    { label: 'Diagnóstico RH', href: '#diagnostico' },
    { label: 'Contacto', href: '#contacto' },
  ];

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.phoneRaw}?text=${encodeURIComponent(
    'Olá! Gostaria de agendar uma consulta de Recursos Humanos com a Escalar.'
  )}`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200 py-3.5 shadow-lg'
          : 'bg-white border-b border-slate-200/80 py-4 shadow-sm'
      }`}
    >
      {/* Top bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-2 hidden lg:flex items-center justify-between text-[11px] text-slate-600 border-b border-slate-200 pb-2 tracking-wide font-medium">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-1.5 text-[#b3872a] font-bold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Luanda, Angola & Além-Fronteiras
          </span>
          <a
            href={`tel:${COMPANY_INFO.phoneRaw}`}
            className="flex items-center gap-1.5 hover:text-[#0a1f3d] transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#b3872a]" />
            <span>{COMPANY_INFO.phoneFormatted}</span>
          </a>
          <a
            href={`mailto:${COMPANY_INFO.email}`}
            className="hover:text-[#0a1f3d] transition-colors font-sans"
          >
            {COMPANY_INFO.email}
          </a>
        </div>
        <div className="flex items-center gap-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-emerald-600 hover:text-emerald-700 transition-colors font-bold"
          >
            <WhatsAppIcon className="w-3.5 h-3.5" />
            <span>WhatsApp Direto</span>
          </a>
          <span className="text-slate-300">|</span>
          <span className="text-slate-500">{COMPANY_INFO.website}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center group">
            <EscalarLogo className="h-9 sm:h-11" variant="dark" />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-[13px] font-semibold text-[#0a1f3d]">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-[#b3872a] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:right-full after:h-[2px] after:bg-[#b3872a] hover:after:right-0 after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="hidden xl:flex items-center gap-2 px-4 py-2 text-xs font-bold text-[#0a1f3d] bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-sm transition-all"
            >
              <Phone className="w-3.5 h-3.5 text-[#b3872a]" />
              <span>{COMPANY_INFO.phone}</span>
            </a>

            <a
              href="#contacto"
              className="btn-gold px-6 py-2.5 rounded-sm text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer shadow-lg"
            >
              <span>Vamos Falar</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center p-2 text-emerald-600 bg-emerald-50 border border-emerald-200 rounded hover:bg-emerald-100 transition-colors"
              title="Contactar no WhatsApp"
            >
              <WhatsAppIcon className="w-5 h-5" />
            </a>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-[#0a1f3d] hover:text-[#b3872a] bg-slate-100 rounded border border-slate-200 transition-colors"
              aria-label="Abrir menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-4 pb-6 mt-3 shadow-2xl animate-fadeIn">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-4 py-3 text-lg font-serif text-[#0a1f3d] hover:text-[#b3872a] hover:bg-slate-50 rounded transition-colors border-l-2 border-transparent hover:border-[#b3872a]"
              >
                {link.label}
              </a>
            ))}

            <div className="pt-4 mt-2 border-t border-slate-200 flex flex-col gap-3">
              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#0a1f3d] bg-slate-50 rounded border border-slate-200"
              >
                <Phone className="w-4 h-4 text-[#b3872a]" />
                <span>Ligar: {COMPANY_INFO.phoneFormatted}</span>
              </a>

              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenProposalModal();
                }}
                className="btn-gold flex items-center justify-center gap-2 px-4 py-3 text-xs font-bold uppercase tracking-wider rounded shadow-lg"
              >
                <span>Solicitar Proposta de Consultoria</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

