import React, { useState } from 'react';
import { DIAGNOSTIC_QUESTIONS, SERVICES } from '../data/escalarData';
import { ClipboardCheck, RotateCcw, Sparkles } from 'lucide-react';

interface HRDiagnosticToolProps {
  onOpenProposalModal: (serviceId?: string) => void;
}

export const HRDiagnosticTool: React.FC<HRDiagnosticToolProps> = ({
  onOpenProposalModal,
}) => {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [isCompleted, setIsCompleted] = useState<boolean>(false);

  const handleSelectOption = (questionId: number, optionIdx: number) => {
    const updated = { ...selectedAnswers, [questionId]: optionIdx };
    setSelectedAnswers(updated);

    if (currentStep < DIAGNOSTIC_QUESTIONS.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setSelectedAnswers({});
    setIsCompleted(false);
  };

  // Calculate results
  const currentQ = DIAGNOSTIC_QUESTIONS[currentStep];

  const getRecommendations = () => {
    const recs: { serviceTitle: string; recommendation: string; serviceId: string }[] = [];

    DIAGNOSTIC_QUESTIONS.forEach((q) => {
      const selectedIdx = selectedAnswers[q.id];
      if (selectedIdx !== undefined) {
        const option = q.options[selectedIdx];
        const matchingService = SERVICES.find((s) => s.id === option.serviceId);
        recs.push({
          serviceTitle: matchingService ? matchingService.title : 'Consultoria em RH',
          recommendation: option.recommendation,
          serviceId: option.serviceId,
        });
      }
    });

    return recs;
  };

  return (
    <section id="diagnostico" className="py-[110px] bg-[#060f1e] text-[#f6f1e6]">
      <div className="max-w-[880px] mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-[640px] mx-auto mb-12">
          <div className="inline-flex items-center gap-2 mb-2">
            <ClipboardCheck className="w-4 h-4 text-[#b3872a]" />
            <span className="font-sans font-bold text-[0.72rem] uppercase tracking-[0.22em] text-[#b3872a]">
              Ferramenta Interativa Escalar
            </span>
          </div>
          <h2 className="font-serif text-[2.2rem] sm:text-[2.7rem] text-[#fbf8f1] font-normal mt-2">
            Diagnóstico Rápido de Recursos Humanos
          </h2>
          <p className="text-[#aab4c4] text-[1.04rem] mt-3 font-sans">
            Responda a 3 perguntas simples para identificar a solução de RH ideal para impulsionar o crescimento da sua empresa em Angola.
          </p>
        </div>

        {/* Diagnostic Wizard Box */}
        <div className="bg-[#0a1f3d] border border-white/10 rounded-sm p-6 sm:p-10 shadow-2xl">
          
          {!isCompleted ? (
            <div>
              {/* Progress Bar */}
              <div className="mb-8">
                <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider text-[#9aa7ba] mb-2 font-sans">
                  <span>Pergunta {currentStep + 1} de {DIAGNOSTIC_QUESTIONS.length}</span>
                  <span className="text-[#e8c468]">{Math.round(((currentStep + 1) / DIAGNOSTIC_QUESTIONS.length) * 100)}% CONCLUÍDO</span>
                </div>
                <div className="w-full h-2 bg-[#060f1e] rounded-full overflow-hidden border border-white/10">
                  <div
                    className="h-full bg-[#b3872a] transition-all duration-500 rounded-full"
                    style={{ width: `${((currentStep + 1) / DIAGNOSTIC_QUESTIONS.length) * 100}%` }}
                  />
                </div>
              </div>

              {/* Question Title */}
              <h3 className="font-serif text-[1.4rem] sm:text-[1.8rem] text-[#fbf8f1] mb-6">
                {currentQ.question}
              </h3>

              {/* Options */}
              <div className="space-y-3 mb-8">
                {currentQ.options.map((opt, idx) => {
                  const isSelected = selectedAnswers[currentQ.id] === idx;
                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(currentQ.id, idx)}
                      className={`w-full text-left p-4 rounded-sm border transition-all cursor-pointer flex items-start gap-3.5 ${
                        isSelected
                          ? 'bg-[#0f2952] border-[#e8c468] text-[#fbf8f1]'
                          : 'bg-[#060f1e] border-white/10 text-[#c7d0dd] hover:border-[#b3872a] hover:bg-[#0a1f3d]'
                      }`}
                    >
                      <div className={`w-6 h-6 rounded-full border flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold ${
                        isSelected ? 'border-[#e8c468] bg-[#e8c468] text-[#060f1e]' : 'border-white/20 text-[#8996a6]'
                      }`}>
                        {String.fromCharCode(65 + idx)}
                      </div>
                      <span className="text-sm font-sans leading-relaxed">
                        {opt.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Back navigation */}
              {currentStep > 0 && (
                <button
                  onClick={() => setCurrentStep((prev) => prev - 1)}
                  className="text-xs font-bold uppercase tracking-wider text-[#9aa7ba] hover:text-[#e8c468] transition-colors cursor-pointer"
                >
                  ← Voltar à pergunta anterior
                </button>
              )}

            </div>
          ) : (
            /* Completed Results View */
            <div className="animate-fadeIn">
              <div className="text-center mb-8">
                <div className="w-14 h-14 rounded-full border-2 border-[#e8c468] text-[#e8c468] flex items-center justify-center mx-auto mb-4 text-2xl font-serif">
                  ✓
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#fbf8f1]">
                  Diagnóstico Concluído!
                </h3>
                <p className="text-sm text-[#aab4c4] mt-2 font-sans">
                  Com base nas suas respostas, aqui estão as recomendações estratégicas prioritárias para a sua organização:
                </p>
              </div>

              {/* Recommendations Cards */}
              <div className="space-y-4 mb-8">
                {getRecommendations().map((rec, i) => (
                  <div
                    key={i}
                    className="p-5 rounded-sm bg-[#060f1e] border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                  >
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#b3872a] block mb-1">
                        {rec.serviceTitle}
                      </span>
                      <p className="text-sm font-semibold text-[#fbf8f1] font-sans">
                        {rec.recommendation}
                      </p>
                    </div>

                    <button
                      onClick={() => onOpenProposalModal(rec.serviceId)}
                      className="btn-gold px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-sm flex-shrink-0 cursor-pointer shadow"
                    >
                      Solicitar Proposta
                    </button>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/10">
                <button
                  onClick={resetQuiz}
                  className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9aa7ba] hover:text-[#e8c468] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Refazer Diagnóstico</span>
                </button>

                <button
                  onClick={() => onOpenProposalModal()}
                  className="btn-gold w-full sm:w-auto px-6 py-3 text-xs font-bold uppercase tracking-widest rounded-sm flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Agendar Consulta Completa</span>
                </button>
              </div>

            </div>
          )}

        </div>

      </div>
    </section>
  );
};

