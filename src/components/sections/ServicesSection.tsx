import Image from 'next/image';
import Link from 'next/link';
import WhatsAppButton from '@/components/WhatsAppButton';
import { GiStomach, GiBabyBottle } from 'react-icons/gi';
import { MdOutlineScience, MdLocalHospital } from 'react-icons/md';

export default function ServicesSection() {
  return (
    <section id="servicios" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Servicios de Gastroenterología en Lima
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Ofrecemos atención especializada con tecnología moderna para el diagnóstico y tratamiento de enfermedades digestivas.
          </p>
        </div>

        {/* Servicio destacado principal */}
        <div className="mb-8">
          <div className="bg-gradient-to-br from-blue-50 to-white border border-gray-200 rounded-lg overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="relative h-64 lg:h-auto">
                <Image
                  src="/images/endoscopia-digestiva-alta.jpeg"
                  alt="Endoscopía Digestiva"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="p-8 lg:p-10 flex flex-col justify-center">
                <div className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-semibold mb-4 w-fit">
                  Procedimiento más solicitado
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Endoscopía Digestiva</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Procedimiento diagnóstico y terapéutico que permite examinar el tracto digestivo superior con equipos de última generación. Realizamos endoscopías con sedación para mayor comodidad del paciente.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="text-xs bg-white border border-gray-200 px-3 py-1 rounded-full text-gray-700">
                    Diagnóstico preciso
                  </span>
                  <span className="text-xs bg-white border border-gray-200 px-3 py-1 rounded-full text-gray-700">
                    Con sedación
                  </span>
                  <span className="text-xs bg-white border border-gray-200 px-3 py-1 rounded-full text-gray-700">
                    Resultados inmediatos
                  </span>
                </div>
                <WhatsAppButton
                  variant="primary"
                  message="Hola, quisiera información sobre endoscopía digestiva"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Grid de servicios estándar */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Consulta Gastroenterología */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 hover:border-primary/50 transition-colors">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                <GiStomach className="w-7 h-7 text-primary" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900 mb-2">Consultas de Gastroenterología</h4>
                <p className="text-sm text-gray-600 mb-4">
                  Evaluación integral de síntomas digestivos. Diagnóstico y tratamiento de reflujo, gastritis, colon irritable y más.
                </p>
                <Link href="/servicios" className="text-sm text-primary font-medium hover:underline cursor-pointer">
                  Más información →
                </Link>
              </div>
            </div>
          </div>

          {/* Gastropediatría */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 hover:border-primary/50 transition-colors">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                <GiBabyBottle className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900 mb-2">Gastropediatría</h4>
                <p className="text-sm text-gray-600 mb-4">
                  Atención especializada para niños y adolescentes con problemas digestivos. Enfoque adaptado a cada etapa.
                </p>
                <Link href="/servicios" className="text-sm text-primary font-medium hover:underline cursor-pointer">
                  Más información →
                </Link>
              </div>
            </div>
          </div>

          {/* Colonoscopía */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 hover:border-primary/50 transition-colors">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                <MdLocalHospital className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900 mb-2">Colonoscopía</h4>
                <p className="text-sm text-gray-600 mb-4">
                  Examen completo del colon para prevención y detección temprana. Recomendado a partir de los 45 años.
                </p>
                <Link href="/servicios" className="text-sm text-primary font-medium hover:underline cursor-pointer">
                  Más información →
                </Link>
              </div>
            </div>
          </div>

          {/* Test de SIBO */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 hover:border-primary/50 transition-colors">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                <MdOutlineScience className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900 mb-2">Test de SIBO</h4>
                <p className="text-sm text-gray-600 mb-4">
                  Prueba especializada para diagnosticar sobrecrecimiento bacteriano intestinal mediante análisis de aliento.
                </p>
                <Link href="/servicios" className="text-sm text-primary font-medium hover:underline cursor-pointer">
                  Más información →
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Servicio especial - Balón Gástrico */}
        <div className="bg-gradient-to-br from-blue-50 to-white border border-gray-200 rounded-lg overflow-hidden">
          <div className="grid lg:grid-cols-5 gap-0">
            <div className="lg:col-span-2 relative h-64 lg:h-auto">
              <Image
                src="/images/balon-intragastrico.jpeg"
                alt="Balón Gástrico"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
            <div className="lg:col-span-3 p-8 lg:p-10">
              <div className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-semibold mb-4">
                Tratamiento de obesidad
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Balón Intragástrico</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Procedimiento no quirúrgico para pérdida de peso efectiva. El balón gástrico se coloca mediante endoscopía y ayuda a reducir la capacidad del estómago, promoviendo la saciedad temprana. Incluye seguimiento nutricional completo.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                  <span>Procedimiento ambulatorio</span>
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                  <span>Seguimiento nutricional incluido</span>
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                  <span>Resultados comprobados</span>
                </li>
              </ul>
              <WhatsAppButton
                variant="primary"
                message="Hola, quisiera información sobre el balón intragástrico"
              />
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <Link
            href="/servicios"
            className="inline-flex items-center justify-center px-8 py-3 border-2 border-primary text-primary font-medium rounded-md hover:bg-primary hover:text-white transition-all duration-200 cursor-pointer"
          >
            Ver todos los servicios
          </Link>
        </div>
      </div>
    </section>
  );
}
