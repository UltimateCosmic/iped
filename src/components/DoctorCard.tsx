'use client';

import Image from 'next/image';
import WhatsAppButton from './WhatsAppButton';
import { FaWhatsapp } from 'react-icons/fa';

interface DoctorCardProps {
  name: string;
  role: string;
  specialty: string;
  education: string;
  subspecialty: string;
  cpm: string;
  rne: string;
  image: string;
  slug: string;
  gender: 'male' | 'female';
  colorIndex?: number;
}

export default function DoctorCard({ name, role, specialty, education, subspecialty, cpm, rne, colorIndex = 0 }: DoctorCardProps) {
  // Mapeo de doctores a sus imágenes PNG
  const doctorImageMap: { [key: string]: string } = {
    'Dr. Luis Enrique Lavado': '/doctores/doc1.png',
    'Dr. Jorge Martínez': '/doctores/doc2.png',
    'Dr. Carlos Rodríguez': '/doctores/doc3.png',
    'Dra. Patricia Salazar': '/doctores/doc4.png',
    'Dra. Andrea Flores': '/doctores/doc5.png',
  };

  // Mapeo de universidades a sus logos
  const getUniversityLogo = (educationText: string) => {
    if (educationText.includes('San Marcos') || educationText.includes('Nacional Mayor')) {
      return '/universidades/unmsm.png';
    }
    if (educationText.includes('Cayetano') || educationText.includes('Heredia')) {
      return '/universidades/upch.png';
    }
    return '/universidades/default.png';
  };

  const doctorPng = doctorImageMap[name] || '/doctores/doc1.png';
  const universityLogo = getUniversityLogo(education);

  // Gradientes más intensos y visibles para cada doctor
  const gradientColors = [
    'from-blue-100 via-blue-50 to-white',         // Azul más visible
    'from-purple-100 via-purple-50 to-white',     // Púrpura más visible
    'from-teal-100 via-teal-50 to-white',         // Verde azulado más visible
    'from-pink-100 via-pink-50 to-white',         // Rosa más visible
    'from-amber-100 via-amber-50 to-white',       // Ámbar más visible
  ];

  const gradientClass = gradientColors[colorIndex % gradientColors.length];

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-200 flex flex-col flex-shrink-0 w-[340px]">
      {/* Header con gradiente y foto del doctor */}
      <div className={`relative h-80 bg-gradient-to-br ${gradientClass} overflow-hidden`}>
        <div className="absolute inset-0 flex items-end justify-center">
          <Image
            src={doctorPng}
            alt={name}
            width={280}
            height={320}
            className="object-contain object-bottom"
          />
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-1">
        {/* Nombre con logo de universidad a la izquierda */}
        <div className="flex items-center gap-3 mb-2">
          <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center px-1">
            <Image
              src={universityLogo}
              alt="Universidad"
              width={32}
              height={32}
              className="object-contain"
            />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-bold text-gray-900 leading-tight">{name}</h3>
          </div>
        </div>
        
        <p className="text-primary font-semibold text-sm mb-2">{role}</p>
        
        {/* CPM y RNE */}
        <div className="flex items-center gap-3 mb-4 text-xs text-gray-600 font-medium">
          <span>CPM: {cpm}</span>
          <span className="text-gray-300">|</span>
          <span>RNE: {rne}</span>
        </div>
        
        <ul className="space-y-2.5 mb-6 text-sm flex-1">
          <li className="flex items-start gap-2.5">
            <span className="flex-shrink-0 w-1.5 h-1.5 bg-primary rounded-full mt-1.5"></span>
            <span className="text-gray-700 leading-relaxed">
              <span className="font-medium text-gray-900">Especialidad:</span> {specialty}
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="flex-shrink-0 w-1.5 h-1.5 bg-primary rounded-full mt-1.5"></span>
            <span className="text-gray-700 leading-relaxed">
              <span className="font-medium text-gray-900">Egresado de:</span> {education}
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="flex-shrink-0 w-1.5 h-1.5 bg-primary rounded-full mt-1.5"></span>
            <span className="text-gray-700 leading-relaxed">
              <span className="font-medium text-gray-900">Subespecialidad:</span> {subspecialty}
            </span>
          </li>
        </ul>
        
        <WhatsAppButton
          variant="primary"
          message={`Hola, quisiera agendar una consulta con ${name}`}
          className="w-full !justify-center"
        >
          <>
            <FaWhatsapp className="w-5 h-5" />
            <span>Reservar cita</span>
          </>
        </WhatsAppButton>
      </div>
    </div>
  );
}
