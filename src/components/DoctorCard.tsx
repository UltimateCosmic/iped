import Image from 'next/image';
import Link from 'next/link';

interface DoctorCardProps {
  name: string;
  role: string;
  specialty: string;
  image: string;
  slug: string;
}

export default function DoctorCard({ name, role, specialty, image, slug }: DoctorCardProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-200">
      <div className="relative h-80 bg-gray-100">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-1">{name}</h3>
        <p className="text-primary font-medium mb-3">{role}</p>
        <p className="text-gray-600 text-sm mb-4 leading-relaxed">{specialty}</p>
        
        <Link
          href={`/staff-medico/${slug}`}
          className="inline-block w-full text-center px-4 py-2 border-2 border-gray-300 text-gray-700 font-medium rounded-md hover:border-primary hover:text-primary transition-all duration-200 cursor-pointer"
        >
          Ver perfil completo
        </Link>
      </div>
    </div>
  );
}
