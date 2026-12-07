import React from 'react';
import escalarLogoImg from '../assets/images/escalar_logo-DHptSvvm.png';

interface EscalarLogoProps {
  className?: string;
  variant?: 'light' | 'dark' | 'full-color';
  showSubtext?: boolean;
}

export const EscalarLogo: React.FC<EscalarLogoProps> = ({
  className = 'h-10',
  variant = 'light',
}) => {
  const isOnDarkBg = variant === 'light';

  return (
    <div
      className={`inline-flex items-center justify-center select-none ${
        isOnDarkBg
          ? 'bg-white px-2.5 py-1 rounded-sm shadow-sm border border-[#d4af37]/30'
          : ''
      } ${className}`}
    >
      <img
        src={escalarLogoImg}
        alt="Escalar — Consultoria em Gestão de Recursos Humanos"
        className="h-full w-auto object-contain"
        referrerPolicy="no-referrer"
      />
    </div>
  );
};
