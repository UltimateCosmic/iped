'use client';

import DoctorCard from './DoctorCard';
import Link from 'next/link';

interface Doctor {
  id: number;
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
}

interface DoctorsCarouselProps {
  doctors: Doctor[];
}

export default function DoctorsCarousel({ doctors }: DoctorsCarouselProps) {
  const scrollCarousel = (direction: 'left' | 'right') => {
    const container = document.getElementById('doctors-carousel');
    if (container) {
      const scrollAmount = direction === 'left' ? -360 : 360;
      container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const scrollToDoctor = (index: number) => {
    const container = document.getElementById('doctors-carousel');
    if (container) {
      container.scrollTo({ left: index * 360, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Nuestros Gastroenterólogos
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Equipo de especialistas con amplia trayectoria en el diagnóstico y tratamiento de enfermedades digestivas.
          </p>
        </div>

        {/* Carrusel con controles de navegación */}
        <div className="relative">
          {/* Botones de navegación para desktop - más separados */}
          <button
            onClick={() => scrollCarousel('left')}
            className="hidden lg:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 z-10 w-12 h-12 items-center justify-center bg-white rounded-full shadow-lg hover:bg-gray-50 transition-colors cursor-pointer border border-gray-200"
            aria-label="Ver doctores anteriores"
          >
            <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={() => scrollCarousel('right')}
            className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 z-10 w-12 h-12 items-center justify-center bg-white rounded-full shadow-lg hover:bg-gray-50 transition-colors cursor-pointer border border-gray-200"
            aria-label="Ver más doctores"
          >
            <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Contenedor del carrusel */}
          <div className="-mx-6 lg:mx-0 relative">
            {/* Fade gradient a la derecha para indicar más contenido */}
            <div className="hidden lg:block absolute right-0 top-0 bottom-4 w-32 bg-gradient-to-l from-gray-50 to-transparent pointer-events-none z-10"></div>
            
            <div 
              id="doctors-carousel"
              className="flex gap-6 overflow-x-auto pb-4 px-6 lg:px-0 snap-x snap-mandatory scrollbar-hide scroll-smooth"
            >
              {doctors.map((doctor, index) => (
                <div key={doctor.id} className="snap-start">
                  <DoctorCard
                    name={doctor.name}
                    role={doctor.role}
                    specialty={doctor.specialty}
                    education={doctor.education}
                    subspecialty={doctor.subspecialty}
                    cpm={doctor.cpm}
                    rne={doctor.rne}
                    image={doctor.image}
                    slug={doctor.slug}
                    gender={doctor.gender}
                    colorIndex={index}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Indicadores de posición para móvil */}
          <div className="flex justify-center gap-2 mt-6 lg:hidden">
            {doctors.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollToDoctor(index)}
                className="w-2 h-2 rounded-full bg-gray-300 hover:bg-primary transition-colors cursor-pointer"
                aria-label={`Ir al doctor ${index + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <Link
            href="/staff-medico"
            className="inline-flex items-center justify-center px-8 py-3 border-2 border-primary text-primary font-medium rounded-md hover:bg-primary hover:text-white transition-all duration-200 cursor-pointer"
          >
            Conocer a todo el equipo médico
          </Link>
        </div>
      </div>
    </section>
  );
}
