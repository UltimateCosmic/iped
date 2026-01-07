import { Star } from 'lucide-react';
import Image from 'next/image';

interface TestimonialCardProps {
  name: string;
  rating: number;
  text: string;
  date: string;
}

export default function TestimonialCard({ name, rating, text, date }: TestimonialCardProps) {
  // Generar iniciales del nombre para el avatar
  const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2);
  
  // Colores estilo Google - colores sólidos sin gradiente
  const avatarColors = [
    'bg-blue-500',
    'bg-green-500',
    'bg-yellow-500',
    'bg-red-500',
    'bg-purple-500',
    'bg-pink-500',
    'bg-indigo-500',
    'bg-orange-500'
  ];
  
  // Seleccionar color basado en la primera letra del nombre (consistente)
  const colorIndex = name.charCodeAt(0) % avatarColors.length;
  const avatarColor = avatarColors[colorIndex];

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow duration-200 relative">
      {/* Logo de Google */}
      <div className="absolute top-4 right-4">
        <Image
          src="/google.svg"
          alt="Google"
          width={20}
          height={20}
        />
      </div>

      <div className="flex items-start gap-3 mb-4">
        {/* Avatar circular con iniciales y color sólido */}
        <div className={`flex-shrink-0 w-12 h-12 rounded-full ${avatarColor} flex items-center justify-center text-white font-semibold`}>
          {initials}
        </div>
        
        <div className="flex-1">
          <p className="font-semibold text-gray-900">{name}</p>
          <p className="text-xs text-gray-500">{date}</p>
        </div>
      </div>
      
      <div className="flex items-center gap-2 mb-3">
        <div className="flex gap-0.5">
          {[...Array(5)].map((_, index) => (
            <Star
              key={index}
              className={`w-4 h-4 ${
                index < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
              }`}
            />
          ))}
        </div>
        {/* Check de verificación */}
        <Image
          src="/verified.svg"
          alt="Verificado"
          width={16}
          height={16}
        />
      </div>
      
      <p className="text-gray-700 text-sm leading-relaxed">{text}</p>
    </div>
  );
}
