'use client';

import { FaWhatsapp } from 'react-icons/fa';

interface WhatsAppButtonProps {
  message?: string;
  className?: string;
  variant?: 'primary' | 'secondary' | 'icon';
  children?: React.ReactNode;
}

export default function WhatsAppButton({
  message = 'Hola, me gustaría agendar una cita',
  className = '',
  variant = 'primary',
  children,
}: WhatsAppButtonProps) {
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  
  const handleClick = () => {
    if (!whatsappNumber) {
      return;
    }
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const isDisabled = !whatsappNumber;

  // Hacer que por defecto los botones WhatsApp sean full width en móviles y auto en pantallas >= sm
  const baseStyles =
    variant === 'icon'
      ? 'inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer'
      : 'w-full sm:w-auto inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer';

  const variantStyles = {
    primary: 'bg-[#25D366] text-white hover:bg-[#20BA5A] focus:ring-[#25D366] px-6 py-3 rounded-md shadow-sm hover:shadow-md',
    secondary: 'bg-white text-[#25D366] border-2 border-[#25D366] hover:bg-[#25D366] hover:text-white focus:ring-[#25D366] px-6 py-3 rounded-md',
    icon: 'bg-[#25D366] text-white hover:bg-[#20BA5A] focus:ring-[#25D366] p-3 rounded-full shadow-lg hover:shadow-xl fixed bottom-6 right-6 z-50',
  };

  const content = children || (
    <>
      <FaWhatsapp className="w-5 h-5" />
      {variant !== 'icon' && <span>Reservar cita</span>}
    </>
  );

  if (isDisabled) {
    return (
      <button
        disabled
        className={`${baseStyles} ${variantStyles[variant]} ${className}`}
        title="WhatsApp no configurado"
      >
        {content}
      </button>
    );
  }

  return (
    <button
      onClick={handleClick}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      aria-label="Reservar cita por WhatsApp"
    >
      {content}
    </button>
  );
}
