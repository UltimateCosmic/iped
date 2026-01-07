import Image from 'next/image';
import Link from 'next/link';
import WhatsAppButton from '@/components/WhatsAppButton';

export default function HeroSection() {
  return (
    <section className="relative bg-white overflow-hidden">
      {/* Imagen de fondo */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-consultorio-2.png"
          alt="Consultorio IPED"
          fill
          className="object-cover"
          priority
          quality={100}
        />
        {/* Overlay con gradiente profesional */}
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-0 items-center min-h-[calc(100vh-5rem)]">
          {/* Contenido izquierda */}
          <div className="px-6 py-16 lg:py-24 lg:px-12">
            <div className="max-w-xl">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-blue-50 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
                Centro especializado en Lima
              </div>

              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                <span className="flex items-center gap-4 flex-nowrap">
                  <Image
                    src="/icon.svg"
                    alt="Ícono estómago"
                    width={32}
                    height={32}
                    className="w-32 h-32 flex-shrink-0"
                  />
                  <span className="leading-tight min-w-0">
                    <span className="inline-block whitespace-nowrap">Especialistas en</span>
                    <span className="block text-primary mt-1 lg:mt-2">
                      Gastroenterología
                    </span>
                  </span>
                </span>
              </h1>

              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Más de 15 años brindando atención médica especializada en
                enfermedades digestivas. Equipo médico certificado y tecnología de
                vanguardia.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <WhatsAppButton
                  variant="primary"
                  message="Hola, quisiera agendar una consulta de gastroenterología"
                />
                <Link
                  href="#servicios"
                  className="inline-flex items-center justify-center px-6 py-3 bg-gray-900 text-white font-medium rounded-md hover:bg-gray-800 transition-all duration-200 cursor-pointer"
                >
                  Nuestros servicios
                </Link>
              </div>

              {/* Stats mejoradas */}
              <div className="grid grid-cols-3 gap-6">
                <div className="border-l-4 border-primary pl-4">
                  <div className="text-3xl font-bold text-gray-900 mb-1">15+</div>
                  <div className="text-sm text-gray-600">Años de experiencia</div>
                </div>
                <div className="border-l-4 border-primary pl-4">
                  <div className="text-3xl font-bold text-gray-900 mb-1">500m²</div>
                  <div className="text-sm text-gray-600">Instalaciones</div>
                </div>
                <div className="border-l-4 border-primary pl-4">
                  <div className="text-3xl font-bold text-gray-900 mb-1">5K+</div>
                  <div className="text-sm text-gray-600">Pacientes</div>
                </div>
              </div>
            </div>
          </div>

          {/* Imagen del doctor con animación */}
          <div className="relative h-[500px] lg:h-[calc(100vh-5rem)] flex items-end justify-center lg:justify-end">
            <div className="relative w-full max-w-md lg:max-w-lg h-full">
              {/* Círculo decorativo animado */}
              <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>

              {/* Imagen del doctor */}
              <div className="relative h-full flex items-end justify-center animate-float mt-5">
                <Image
                  src="/images/hero-doc.png"
                  alt="Doctor especialista IPED"
                  width={600}
                  height={800}
                  className="object-contain object-bottom h-[95%] w-auto"
                  priority
                />
              </div>

              {/* Card flotante de credenciales */}
              <div
                className="absolute bottom-20 right-4 lg:right-12 bg-white rounded-xl shadow-xl p-4 animate-fade-in-up"
                style={{ animationDelay: '0.5s' }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full overflow-hidden">
                    <Image
                      src="/cmp.png"
                      alt="CMP"
                      width={48}
                      height={48}
                      className="object-contain w-12 h-12"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">
                      Dr. Luis Enrique Lavado
                    </p>
                    <p className="text-xs text-gray-500">
                      Médico Gastroenterólogo
                    </p>
                    <p className="text-xs text-primary font-medium">
                      CMP Verificado
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
