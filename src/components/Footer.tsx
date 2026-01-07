import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';
import { contactInfo } from '@/lib/data/home';

const navigation = {
  institucional: [
    { name: 'Conócenos', href: '/conocenos' },
    { name: 'Staff Médico', href: '/staff-medico' },
    { name: 'Servicios', href: '/servicios' },
    { name: 'Contacto', href: '/contacto' },
  ],
  servicios: [
    { name: 'Consultas Gastroenterología', href: '/servicios#consultas' },
    { name: 'Endoscopía Digestiva', href: '/servicios#endoscopia' },
    { name: 'Colonoscopía', href: '/servicios#colonoscopia' },
    { name: 'Balón Gástrico', href: '/servicios#balon' },
  ],
  social: [
    { icon: Facebook, label: 'Facebook', href: '#' },
    { icon: Instagram, label: 'Instagram', href: '#' },
    { icon: Linkedin, label: 'LinkedIn', href: '#' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Columna 1: Logo e Institucional */}
          <div>
            <div className="mb-4">
              <Image
                src="/iped-long-neutral.svg"
                alt="IPED - Instituto Peruano de Enfermedades Digestivas"
                width={120}
                height={40}
                className="h-8 w-auto mb-3"
              />
              <p className="text-sm text-gray-400">
                Instituto Peruano de Enfermedades Digestivas
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-white font-semibold text-sm mb-3">Institucional</h3>
              {navigation.institucional.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block text-sm hover:text-white transition-colors duration-200"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Columna 2: Servicios */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4">Servicios</h3>
            <div className="space-y-2">
              {navigation.servicios.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block text-sm hover:text-white transition-colors duration-200"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Columna 3: Contacto */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4">Contacto</h3>
            <div className="space-y-3">
              <a
                href={`tel:${contactInfo.phone}`}
                className="flex items-start gap-3 text-sm hover:text-white transition-colors duration-200 group"
              >
                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary group-hover:text-white transition-colors" />
                <span>{contactInfo.phone}</span>
              </a>
              <a
                href={`mailto:${contactInfo.email}`}
                className="flex items-start gap-3 text-sm hover:text-white transition-colors duration-200 group"
              >
                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary group-hover:text-white transition-colors" />
                <span>{contactInfo.email}</span>
              </a>
              <div className="flex items-start gap-3 text-sm">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary" />
                <span>{contactInfo.address}</span>
              </div>
            </div>
          </div>

          {/* Columna 4: Redes Sociales */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4">Síguenos</h3>
            <div className="flex gap-4">
              {navigation.social.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="p-2 rounded-full bg-gray-800 hover:bg-primary text-gray-300 hover:text-white transition-all duration-200"
                  aria-label={item.label}
                >
                  <item.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
            <div className="mt-6">
              <p className="text-xs text-gray-400 leading-relaxed">
                Horario de atención:<br />
                Lunes a Viernes: 8:00 - 20:00<br />
                Sábados: 8:00 - 14:00
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-400">
              © {new Date().getFullYear()} Instituto Peruano de Enfermedades Digestivas. Todos los derechos reservados.
            </p>
            <div className="flex gap-6 text-sm">
              <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                Política de Privacidad
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                Términos de Uso
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
