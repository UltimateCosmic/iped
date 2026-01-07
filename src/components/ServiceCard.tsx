import Image from 'next/image';
import Link from 'next/link';
import { Stethoscope, Baby, Microscope, Activity, Heart, FlaskConical, ArrowRight } from 'lucide-react';

interface ServiceCardProps {
  title: string;
  description: string;
  image: string | null;
  icon: string;
}

const iconMap = {
  Stethoscope,
  Baby,
  Microscope,
  Activity,
  Heart,
  FlaskConical,
};

export default function ServiceCard({ title, description, image, icon }: ServiceCardProps) {
  const Icon = iconMap[icon as keyof typeof iconMap] || Stethoscope;

  return (
    <div className="group bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-200">
      {image ? (
        <div className="relative h-48 bg-gray-100">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>
      ) : (
        <div className="h-48 bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
          <Icon className="w-16 h-16 text-primary" />
        </div>
      )}
      
      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-3">{title}</h3>
        <p className="text-gray-600 text-sm mb-4 leading-relaxed">{description}</p>
        
        <Link
          href="/servicios"
          className="inline-flex items-center gap-2 text-primary font-medium text-sm hover:gap-3 transition-all duration-200 cursor-pointer"
        >
          Ver detalles
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
