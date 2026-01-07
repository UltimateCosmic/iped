import Image from 'next/image';
import { institutionalData } from '@/lib/data/home';
import { Award, Users, Microscope, Heart } from 'lucide-react';

export default function InstitutionalSection() {
  return (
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
  );
}
