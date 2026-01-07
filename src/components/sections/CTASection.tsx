import Image from 'next/image';
import Link from 'next/link';
import WhatsAppButton from '@/components/WhatsAppButton';

export default function CTASection() {
  return (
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
        <div className="absolute inset-0 bg-primary/85"></div>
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
  );
}
