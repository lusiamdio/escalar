import React from 'react';
import dimbuImg from '../assets/images/IMG-20260814-WA0007.jpg';
import lusimadioImg from '../assets/images/ChatGPT Image Aug 14, 2026, 04_06_19 PM.png';

export const LeadershipSection: React.FC = () => {
  return (
    <section id="equipa" className="py-[110px] bg-[#f6f1e6] text-[#141c26]">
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
              Quem Lidera a Escalar
            </span>
          </div>
          <h2 className="font-serif text-[2.2rem] sm:text-[2.7rem] text-[#0a1f3d] font-normal mt-3">
            Liderança com propósito
          </h2>
        </div>

        {/* Leader Card 1: Ms Dimbu Soki Simão */}
        <div className="bg-[#fbf8f1] shadow-[0_24px_60px_-24px_rgba(6,15,30,0.35)] mb-10 overflow-hidden grid grid-cols-1 md:grid-cols-[340px_1fr]">
          <div className="relative min-h-[320px] bg-[#0a1f3d]">
            <img
              src={dimbuImg}
              alt="Ms Dimbu Soki Simão, Fundadora e Diretora Executiva da Escalar"
              className="w-full h-full object-cover object-top min-h-[320px]"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="p-8 sm:p-10">
            <div className="text-[#b3872a] font-bold text-[0.74rem] tracking-[0.18em] uppercase">
              Fundadora | Diretora Executiva
            </div>
            <h3 className="font-serif text-[1.55rem] text-[#0a1f3d] my-2">
              Ms Dimbu Soki Simão
            </h3>
            <p className="font-serif italic text-[#12305a] text-[1.08rem] leading-[1.5] border-l-2 border-[#dbb84a] pl-4 mb-[22px]">
              “Acredito que o verdadeiro crescimento das organizações começa com o desenvolvimento das pessoas.”
            </p>
            <ul className="list-none p-0 m-0 grid gap-2.5">
              <li className="flex gap-2.5 items-start text-[0.9rem] text-[#4d5a6b] leading-relaxed">
                <span className="flex-shrink-0 w-[7px] h-[7px] mt-[6px] bg-[#c9a227] [clip-path:polygon(0_0,60%_0,100%_50%,60%_100%,0_100%,40%_50%)]" />
                <span><b className="text-[#0a1f3d] font-bold">Líder visionária</b> — consultora em Recursos Humanos e empreendedora angolana, com mais de 10 anos de experiência a impulsionar o talento humano e a transformação organizacional.</span>
              </li>
              <li className="flex gap-2.5 items-start text-[0.9rem] text-[#4d5a6b] leading-relaxed">
                <span className="flex-shrink-0 w-[7px] h-[7px] mt-[6px] bg-[#c9a227] [clip-path:polygon(0_0,60%_0,100%_50%,60%_100%,0_100%,40%_50%)]" />
                <span><b className="text-[#0a1f3d] font-bold">Mestre</b> em Gestão de Recursos Humanos e Desenvolvimento Organizacional.</span>
              </li>
              <li className="flex gap-2.5 items-start text-[0.9rem] text-[#4d5a6b] leading-relaxed">
                <span className="flex-shrink-0 w-[7px] h-[7px] mt-[6px] bg-[#c9a227] [clip-path:polygon(0_0,60%_0,100%_50%,60%_100%,0_100%,40%_50%)]" />
                <span>Mais de <b className="text-[#0a1f3d] font-bold">10 anos</b> de experiência em Consultoria em RH, com actuação em banca, telecomunicações, indústria, retalho e serviços.</span>
              </li>
              <li className="flex gap-2.5 items-start text-[0.9rem] text-[#4d5a6b] leading-relaxed">
                <span className="flex-shrink-0 w-[7px] h-[7px] mt-[6px] bg-[#c9a227] [clip-path:polygon(0_0,60%_0,100%_50%,60%_100%,0_100%,40%_50%)]" />
                <span>Experiência em liderança de equipas, planeamento estratégico, desenvolvimento de talento, cultura organizacional e gestão de desempenho.</span>
              </li>
              <li className="flex gap-2.5 items-start text-[0.9rem] text-[#4d5a6b] leading-relaxed">
                <span className="flex-shrink-0 w-[7px] h-[7px] mt-[6px] bg-[#c9a227] [clip-path:polygon(0_0,60%_0,100%_50%,60%_100%,0_100%,40%_50%)]" />
                <span>Reconhecida pela sua abordagem <b className="text-[#0a1f3d] font-bold">estratégica, humana e inovadora</b> na resolução de desafios organizacionais.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Leader Card 2: Lusimanadio S Simão, MBA */}
        <div className="bg-[#fbf8f1] shadow-[0_24px_60px_-24px_rgba(6,15,30,0.35)] overflow-hidden grid grid-cols-1 md:grid-cols-[340px_1fr]">
          <div className="relative min-h-[320px] bg-[#0a1f3d] md:order-2">
            <img
              src={lusimadioImg}
              alt="Lusimanadio S Simão, MBA, Presidente do Conselho Administrativo da Escalar"
              className="w-full h-full object-cover object-top min-h-[320px]"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="p-8 sm:p-10 md:order-1">
            <div className="text-[#b3872a] font-bold text-[0.74rem] tracking-[0.18em] uppercase">
              Presidente do Conselho Administrativo
            </div>
            <h3 className="font-serif text-[1.55rem] text-[#0a1f3d] my-2">
              Lusimanadio S Simão, MBA
            </h3>
            <p className="font-serif italic text-[#12305a] text-[1.08rem] leading-[1.5] border-l-2 border-[#dbb84a] pl-4 mb-[22px]">
              “Liderar com propósito. Transformar pessoas. Impulsionar organizações. Gerar impacto que dura.”
            </p>
            <ul className="list-none p-0 m-0 grid gap-2.5">
              <li className="flex gap-2.5 items-start text-[0.9rem] text-[#4d5a6b] leading-relaxed">
                <span className="flex-shrink-0 w-[7px] h-[7px] mt-[6px] bg-[#c9a227] [clip-path:polygon(0_0,60%_0,100%_50%,60%_100%,0_100%,40%_50%)]" />
                <span><b className="text-[#0a1f3d] font-bold">Mestre</b> em Gestão de Empresas — Global Management, pela Monarch Business School Switzerland.</span>
              </li>
              <li className="flex gap-2.5 items-start text-[0.9rem] text-[#4d5a6b] leading-relaxed">
                <span className="flex-shrink-0 w-[7px] h-[7px] mt-[6px] bg-[#c9a227] [clip-path:polygon(0_0,60%_0,100%_50%,60%_100%,0_100%,40%_50%)]" />
                <span>Orador Internacional e membro do <b className="text-[#0a1f3d] font-bold">John Maxwell Leadership Team</b>.</span>
              </li>
              <li className="flex gap-2.5 items-start text-[0.9rem] text-[#4d5a6b] leading-relaxed">
                <span className="flex-shrink-0 w-[7px] h-[7px] mt-[6px] bg-[#c9a227] [clip-path:polygon(0_0,60%_0,100%_50%,60%_100%,0_100%,40%_50%)]" />
                <span><b className="text-[#0a1f3d] font-bold">3x Amazon Bestseller</b>, autor de &quot;Entrepreneurs Handbook — A Practical Guide to Business Growth in Africa&quot; e &quot;The New Era of Leaders&quot;.</span>
              </li>
              <li className="flex gap-2.5 items-start text-[0.9rem] text-[#4d5a6b] leading-relaxed">
                <span className="flex-shrink-0 w-[7px] h-[7px] mt-[6px] bg-[#c9a227] [clip-path:polygon(0_0,60%_0,100%_50%,60%_100%,0_100%,40%_50%)]" />
                <span><b className="text-[#0a1f3d] font-bold">Black Belt Lean Six Sigma</b> Certified · Associate Member of CIM Chartered Manager of Canada.</span>
              </li>
              <li className="flex gap-2.5 items-start text-[0.9rem] text-[#4d5a6b] leading-relaxed">
                <span className="flex-shrink-0 w-[7px] h-[7px] mt-[6px] bg-[#c9a227] [clip-path:polygon(0_0,60%_0,100%_50%,60%_100%,0_100%,40%_50%)]" />
                <span><b className="text-[#0a1f3d] font-bold">Best Mentor Award in Africa 2023</b> · African Entrepreneurs and Business Professional Award 2024.</span>
              </li>
            </ul>
          </div>
        </div>

      </div>
    </section>
  );
};

