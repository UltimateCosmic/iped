import Image from 'next/image';
import { accreditations } from '@/lib/data/home';

export default function AccreditationsSection() {
  return (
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
  );
}
