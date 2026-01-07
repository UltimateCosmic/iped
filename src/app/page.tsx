import WhatsAppButton from "@/components/WhatsAppButton";
import TestimonialCard from "@/components/TestimonialCard";
import DoctorCard from "@/components/DoctorCard";
import Image from "next/image";
import Link from "next/link";
import { testimonials, institutionalData, accreditations, doctors } from "@/lib/data/home";
import { Award, Users, Microscope, Heart } from "lucide-react";
import { GiStomach, GiBabyBottle } from "react-icons/gi";
import { MdOutlineScience, MdLocalHospital } from "react-icons/md";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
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
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent"></div>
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
                  Especialistas en
                  <span className="block text-primary mt-2">Gastroenterología</span>
                </h1>

                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  Más de 15 años brindando atención médica especializada en enfermedades digestivas. 
                  Equipo médico certificado y tecnología de vanguardia.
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
                <div className="absolute bottom-20 right-4 lg:right-12 bg-white rounded-xl shadow-xl p-4 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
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
                      <p className="text-xs text-gray-500">Médicos certificados</p>
                      <p className="text-sm font-bold text-gray-900">CMP Verificado</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sección Testimonios */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Lo que dicen nuestros pacientes
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Opiniones reales de pacientes que confiaron en nuestros especialistas
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((testimonial) => (
              <TestimonialCard
                key={testimonial.id}
                name={testimonial.name}
                rating={testimonial.rating}
                text={testimonial.text}
                date={testimonial.date}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Bloque Institucional */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              {institutionalData.title}
            </h2>
            <p className="text-lg text-gray-600">
              {institutionalData.description}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {institutionalData.features.map((feature, index) => {
              const icons = [Award, Users, Microscope, Heart];
              const Icon = icons[index];

              return (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-50 rounded-full mb-4">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 bg-blue-50 rounded-xl p-8 lg:p-12">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Instalaciones diseñadas para tu comodidad
                </h3>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  Contamos con consultorios equipados, salas de procedimientos con
                  tecnología moderna y áreas de espera cómodas. Todo pensado para
                  que tu experiencia sea lo más agradable posible.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-sm">
                      ✓
                    </span>
                    <span className="text-gray-700">
                      Salas de endoscopía con equipos de última generación
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-sm">
                      ✓
                    </span>
                    <span className="text-gray-700">Consultorios privados y cómodos</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-sm">
                      ✓
                    </span>
                    <span className="text-gray-700">Áreas de espera con wifi gratuito</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-sm">
                      ✓
                    </span>
                    <span className="text-gray-700">Estacionamiento disponible</span>
                  </li>
                </ul>
              </div>
              <div className="relative h-[400px] rounded-lg overflow-hidden">
                <Image
                  src="/images/consultorio.jpeg"
                  alt="Instalaciones IPED"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sección Acreditaciones */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Acreditaciones y alianzas
            </h2>
            <p className="text-gray-600">
              Respaldados por las principales organizaciones médicas
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {accreditations.map((accreditation, idx) => {
              const logos = [
                '/acreditaciones/colegio-medico-del-peru.png',
                '/acreditaciones/dirsapol.png',
                '/acreditaciones/iso-9001.png',
                '/acreditaciones/minsa.png',
                '/acreditaciones/municipalidad-de-lima.png',
              ];
              const logoSrc = logos[idx] ?? logos[0];

              return (
                <div
                  key={accreditation.id}
                  className="bg-white border-2 border-gray-200 rounded-lg p-6 flex items-center justify-center text-center hover:border-primary transition-colors duration-200"
                >
                  <Image
                    src={logoSrc}
                    alt={accreditation.name}
                    width={160}
                    height={64}
                    className="object-contain h-12"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sección Servicios */}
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

      {/* Sección Gastroenterólogos */}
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

          {/* Carrusel horizontal con scroll */}
          <div className="relative">
            <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide">
              {doctors.map((doctor) => (
                <DoctorCard
                  key={doctor.id}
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

      {/* CTA Final */}
      <section className="relative py-16 lg:py-24 overflow-hidden">
        {/* Background image con overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/consultorio.jpeg"
            alt="Consulta en IPED"
            fill
            className="object-cover"
            sizes="100vw"
          />
          {/* Overlay oscuro para mejorar legibilidad */}
          <div className="absolute inset-0 bg-primary/90"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <div className="text-white">
              <h2 className="text-3xl lg:text-5xl font-bold mb-6">
                ¿Listo para mejorar tu salud digestiva?
              </h2>
              <p className="text-lg lg:text-xl text-blue-100 mb-10 leading-relaxed">
                Agenda tu cita con nuestros especialistas. Contamos con horarios flexibles y atención personalizada para cada paciente.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <WhatsAppButton
                  variant="primary"
                  message="Hola, quisiera agendar una consulta con un gastroenterólogo"
                />
                <Link
                  href="/contacto"
                  className="inline-flex items-center justify-center px-8 py-3 bg-white text-primary font-medium rounded-md hover:bg-gray-100 transition-all duration-200 cursor-pointer"
                >
                  Ver ubicación y horarios
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp Button flotante */}
      <WhatsAppButton variant="icon" />
    </div>
  );
}
