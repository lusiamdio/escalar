import React, { useState } from 'react';
import { SERVICES, COMPANY_INFO } from '../data/escalarData';
import { X, Send } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ProposalModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedServiceId?: string;
}

export const ProposalModal: React.FC<ProposalModalProps> = ({
  isOpen,
  onClose,
  preselectedServiceId = '',
}) => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    serviceId: preselectedServiceId || '',
    employeesCount: '10-50',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const selectedService = SERVICES.find((s) => s.id === (formData.serviceId || preselectedServiceId));

  const whatsappMessage = `Olá Escalar! Gostaria de solicitar uma proposta comercial.
*Nome:* ${formData.name || 'Não informado'}
*Empresa:* ${formData.company || 'Não informada'}
*Telefone:* ${formData.phone || 'Não informado'}
*Serviço de Interesse:* ${selectedService ? selectedService.title : 'Consultoria Geral em RH'}
*Nº Colaboradores:* ${formData.employeesCount}`;

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.phoneRaw}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#030914]/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-xl bg-[#060f1e] border border-white/10 rounded-sm p-6 sm:p-8 shadow-2xl text-[#f6f1e6]">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-sm text-[#9aa7ba] hover:text-[#fbf8f1] bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
          aria-label="Fechar"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="mb-4">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#b3872a]">
                Solicitação de Proposta Comercial
              </span>
              <h3 className="font-serif text-[1.6rem] text-[#fbf8f1] mt-1">
                Solicitar Proposta de Consultoria
              </h3>
              <p className="text-xs text-[#9aa7ba] mt-1 font-sans">
                Preencha os dados da sua empresa para receber uma proposta personalizada.
              </p>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#c7d0dd] mb-1 font-sans">
                Serviço Seleccionado
              </label>
              <select
                value={formData.serviceId || preselectedServiceId}
                onChange={(e) => setFormData({ ...formData, serviceId: e.target.value })}
                className="w-full px-4 py-2.5 bg-[#0a1f3d] border border-white/15 text-[#fbf8f1] text-xs font-sans focus:border-[#e8c468] focus:outline-none rounded-sm"
              >
                <option value="">Consultoria Geral em RH</option>
                {SERVICES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#c7d0dd] mb-1 font-sans">
                  Seu Nome *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Seu nome"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2.5 bg-[#0a1f3d] border border-white/15 text-[#fbf8f1] text-xs focus:border-[#e8c468] focus:outline-none rounded-sm"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#c7d0dd] mb-1 font-sans">
                  Nome da Empresa
                </label>
                <input
                  type="text"
                  placeholder="Nome da sua empresa"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full px-4 py-2.5 bg-[#0a1f3d] border border-white/15 text-[#fbf8f1] text-xs focus:border-[#e8c468] focus:outline-none rounded-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#c7d0dd] mb-1 font-sans">
                  Telefone / WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+244 9XX XXX XXX"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-2.5 bg-[#0a1f3d] border border-white/15 text-[#fbf8f1] text-xs focus:border-[#e8c468] focus:outline-none rounded-sm"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#c7d0dd] mb-1 font-sans">
                  Nº de Colaboradores
                </label>
                <select
                  value={formData.employeesCount}
                  onChange={(e) => setFormData({ ...formData, employeesCount: e.target.value })}
                  className="w-full px-4 py-2.5 bg-[#0a1f3d] border border-white/15 text-[#fbf8f1] text-xs focus:border-[#e8c468] focus:outline-none rounded-sm"
                >
                  <option value="1-10">1 - 10 Colaboradores</option>
                  <option value="10-50">10 - 50 Colaboradores</option>
                  <option value="50-200">50 - 200 Colaboradores</option>
                  <option value="200+">Mais de 200 Colaboradores</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#c7d0dd] mb-1 font-sans">
                Observações / Detalhes do Pedido
              </label>
              <textarea
                rows={3}
                placeholder="Indique os principais objetivos da sua empresa..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full px-4 py-2.5 bg-[#0a1f3d] border border-white/15 text-[#fbf8f1] text-xs focus:border-[#e8c468] focus:outline-none rounded-sm"
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                type="submit"
                className="btn-gold flex-1 py-3 px-6 text-xs font-bold uppercase tracking-widest rounded-sm flex items-center justify-center gap-2 cursor-pointer shadow-lg"
              >
                <Send className="w-4 h-4" />
                <span>Enviar Pedido de Proposta</span>
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-gold py-3 px-6 text-xs font-bold uppercase tracking-widest rounded-sm flex items-center justify-center gap-2"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>

          </form>
        ) : (
          <div className="text-center py-6 space-y-4">
            <div className="w-14 h-14 rounded-full border-2 border-[#e8c468] text-[#e8c468] flex items-center justify-center mx-auto text-2xl font-serif">
              ✓
            </div>
            <h3 className="font-serif text-2xl text-[#fbf8f1]">
              Pedido de Proposta Registado!
            </h3>
            <p className="text-xs text-[#aab4c4] max-w-sm mx-auto font-sans">
              Obrigado, <strong className="text-[#e8c468]">{formData.name}</strong>. A nossa equipa analisará a sua solicitação e enviará a proposta comercial em breve.
            </p>

            <div className="pt-4 flex flex-col gap-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold w-full py-3 px-4 text-xs font-bold uppercase tracking-widest rounded-sm flex items-center justify-center gap-2"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Confirmar Urgência no WhatsApp</span>
              </a>

              <button
                onClick={onClose}
                className="w-full py-2.5 text-xs font-bold uppercase tracking-wider text-[#9aa7ba] hover:text-[#fbf8f1] transition-colors cursor-pointer"
              >
                Fechar Janela
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

