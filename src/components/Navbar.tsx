'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, MapPin, Phone, Mail } from 'lucide-react';
import Image from 'next/image';
import WhatsAppButton from './WhatsAppButton';
import { FaWhatsapp } from 'react-icons/fa';
import { contactInfo } from '@/lib/data/home';

const navigation = [
  { name: 'Inicio', href: '/' },
  { name: 'Conócenos', href: '/conocenos' },
  { name: 'Staff Médico', href: '/staff-medico' },
  { name: 'Servicios', href: '/servicios' },
  { name: 'Contacto', href: '/contacto' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setIsOpen(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  const isActive = (href: string) => {
    return pathname === href;
  };

  // Enlace directo a WhatsApp
  const whatsappLink = `https://wa.me/${contactInfo.whatsapp.replace(/\D/g, '')}`;

  return (
    <>
      {/* Top Bar - Información de contacto */}
      <div className="hidden lg:block bg-primary text-white py-2 fixed top-0 left-0 right-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-2 text-xs sm:text-sm">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span className="hidden md:inline">{contactInfo.address}</span>
                <span className="md:hidden">Miraflores, Lima</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <a href={`tel:${contactInfo.phone}`} className="flex items-center gap-2 hover:text-blue-100 transition-colors">
                <Phone className="w-4 h-4" />
                <span>{contactInfo.phone}</span>
              </a>

              <a href={`mailto:${contactInfo.email}`} className="hidden sm:flex items-center gap-2 hover:text-blue-100 transition-colors">
                <Mail className="w-4 h-4" />
                <span>{contactInfo.email}</span>
              </a>

              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-blue-100 transition-colors">
                <FaWhatsapp className="w-4 h-4" />
                <span>WhatsApp: {contactInfo.whatsapp}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Navbar principal */}
      <nav
        className={`fixed lg:top-9 left-0 right-0 z-40 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md' : 'bg-white'
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex-shrink-0">
              <div className="flex items-center">
                <Image
                  src="/iped-long.svg"
                  alt="IPED - Instituto Peruano de Enfermedades Digestivas"
                  width={120}
                  height={40}
                  className="h-10 w-auto"
                  priority
                />
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex lg:items-center lg:gap-8">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`text-sm font-medium transition-colors duration-200 ${isActive(item.href)
                    ? 'text-primary border-b-2 border-primary'
                    : 'text-gray-700 hover:text-primary'
                    } py-1`}
                >
                  {item.name}
                </Link>
              ))}
            </div>

            {/* CTA Button Desktop */}
            <div className="hidden lg:block">
              <WhatsAppButton variant="primary" />
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-md text-gray-700 hover:text-primary hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary cursor-pointer"
              aria-expanded="false"
            >
              <span className="sr-only">Abrir menú</span>
              {isOpen ? (
                <X className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          className={`lg:hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
            }`}
        >
          <div className="px-4 pt-2 pb-6 space-y-1 bg-white border-t border-gray-100 shadow-lg">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`block px-4 py-3 text-base font-medium rounded-md transition-colors duration-200 ${isActive(item.href)
                  ? 'text-primary bg-blue-50'
                  : 'text-gray-700 hover:text-primary hover:bg-gray-50'
                  }`}
              >
                {item.name}
              </Link>
            ))}
            <div className="pt-4">
              <WhatsAppButton variant="primary" className="w-full" />
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
