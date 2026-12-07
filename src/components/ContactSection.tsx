import React, { useEffect, useRef } from 'react';

export const ContactSection: React.FC = () => {
  const formContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = formContainerRef.current;
    if (!container || container.childElementCount > 0) return;

    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.src = 'https://form.jotform.com/jsform/263406538774062';
    script.async = true;
    container.appendChild(script);
  }, []);

  return (
    <section id="contacto" className="py-[110px] bg-[#060f1e] text-[#f6f1e6]">
      <div className="max-w-[1180px] mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="max-w-[640px] mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-2">
            <div className="inline-flex items-end gap-1">
              <span className="chev-span chev-span-1"></span>
              <span className="chev-span chev-span-2"></span>
              <span className="chev-span chev-span-3"></span>
            </div>
            <span className="font-sans font-bold text-[0.72rem] uppercase tracking-[0.22em] text-[#b3872a]">
              Contacto
            </span>
          </div>
          <h2 className="font-serif text-[2.2rem] sm:text-[2.7rem] text-[#fbf8f1] font-normal mt-3">
            Vamos escalar juntos
          </h2>
          <p className="text-[#aab4c4] text-[1.04rem] mt-4 font-sans">
            Vamos escalar juntos o potencial humano da sua organização. Entre em contacto com a nossa equipa de consultores em Luanda.
          </p>
        </div>

        {/* Embedded Jotform Container */}
        <div className="max-w-[880px] mx-auto bg-white border border-[#d4af37]/30 rounded-sm shadow-2xl overflow-hidden p-2 sm:p-4">
          <div ref={formContainerRef} className="w-full min-h-[540px]" />
        </div>
      </div>
    </section>
  );
};
