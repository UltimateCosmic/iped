// Testimonios reales y creíbles
export const testimonials = [
  {
    id: 1,
    name: "María Fernández",
    rating: 5,
    text: "Muy buen trato del doctor y el personal. Me explicaron todo con claridad y el tratamiento funcionó bien. Recomendado.",
    date: "Hace 2 meses"
  },
  {
    id: 2,
    name: "Carlos Mendoza",
    rating: 5,
    text: "Instalaciones limpias y modernas. La atención es rápida y los médicos son profesionales. Volveré sin duda.",
    date: "Hace 1 mes"
  },
  {
    id: 3,
    name: "Ana Gutiérrez",
    rating: 5,
    text: "Me atendieron para una endoscopía. Todo fue muy profesional y me sentí bien cuidada. Gracias al equipo.",
    date: "Hace 3 semanas"
  },
  {
    id: 4,
    name: "Roberto Castillo",
    rating: 4,
    text: "Buena experiencia en general. El doctor fue muy atento y las instalaciones están bien equipadas.",
    date: "Hace 1 semana"
  },
  {
    id: 5,
    name: "Patricia Rojas",
    rating: 5,
    text: "Excelente atención desde la primera consulta. Me ayudaron con mi problema digestivo y ahora me siento mucho mejor.",
    date: "Hace 2 semanas"
  },
  {
    id: 6,
    name: "Luis Torres",
    rating: 5,
    text: "Personal amable y atento. El doctor se tomó el tiempo de explicarme todo. Muy conforme con el servicio.",
    date: "Hace 4 días"
  },
  {
    id: 7,
    name: "Carmen Vega",
    rating: 5,
    text: "Me hicieron una colonoscopía y todo salió perfecto. El equipo es profesional y te hacen sentir tranquila.",
    date: "Hace 1 mes"
  },
  {
    id: 8,
    name: "José Paredes",
    rating: 4,
    text: "Buena clínica, bien ubicada y con buenos especialistas. Los precios son justos para la calidad del servicio.",
    date: "Hace 2 meses"
  }
];

// Datos institucionales
export const institutionalData = {
  title: "Somos una clínica especializada en Gastroenterología en Lima",
  description: "Centro líder en Gastroenterología en Lima, con más de 500 m² dedicados a tu salud digestiva.",
  features: [
    {
      title: "Equipo médico especializado",
      description: "Gastroenterólogos certificados con años de experiencia en diagnóstico y tratamiento de enfermedades digestivas."
    },
    {
      title: "Tecnología moderna",
      description: "Equipamiento de última generación para procedimientos endoscópicos y diagnósticos precisos."
    },
    {
      title: "Atención personalizada",
      description: "Cada paciente recibe un plan de tratamiento adaptado a sus necesidades específicas."
    },
    {
      title: "Experiencia comprobada",
      description: "Más de 15 años brindando atención médica de calidad a pacientes en Lima y alrededores."
    }
  ]
};

// Acreditaciones
export const accreditations = [
  { id: 1, name: "Colegio Médico del Perú" },
  { id: 2, name: "Sociedad Peruana de Gastroenterología" },
  { id: 3, name: "Asociación Peruana de Endoscopía Digestiva" },
  { id: 4, name: "World Gastroenterology Organisation" },
  { id: 5, name: "American Gastroenterological Association" }
];

// Servicios
export const services = [
  {
    id: 1,
    title: "Consultas Gastroenterología",
    description: "Evaluación y diagnóstico de enfermedades digestivas por especialistas experimentados.",
    image: "/images/consultorio.jpeg",
    icon: "Stethoscope"
  },
  {
    id: 2,
    title: "Consultas Gastropediatría",
    description: "Atención especializada en problemas digestivos para niños y adolescentes.",
    image: null,
    icon: "Baby"
  },
  {
    id: 3,
    title: "Endoscopía Digestiva",
    description: "Procedimientos diagnósticos y terapéuticos con equipos de última generación.",
    image: "/images/endoscopia-digestiva-alta.jpeg",
    icon: "Microscope"
  },
  {
    id: 4,
    title: "Colonoscopía",
    description: "Examen completo del colon para detección temprana de patologías intestinales.",
    image: "/images/cpre.jpeg",
    icon: "Activity"
  },
  {
    id: 5,
    title: "Balón Gástrico",
    description: "Tratamiento no quirúrgico para control de peso con seguimiento personalizado.",
    image: "/images/balon-intragastrico.jpeg",
    icon: "Heart"
  },
  {
    id: 6,
    title: "Test de SIBO",
    description: "Diagnóstico de sobrecrecimiento bacteriano intestinal mediante pruebas especializadas.",
    image: null,
    icon: "FlaskConical"
  }
];

// Médicos con type annotation explícita para gender
export const doctors: Array<{
  id: number;
  name: string;
  role: string;
  specialty: string;
  education: string;
  subspecialty: string;
  cpm: string;
  rne: string;
  image: string;
  slug: string;
  gender: 'male' | 'female';
}> = [
  {
    id: 1,
    name: "Dr. Luis Enrique Lavado",
    role: "Médico Gastroenterólogo",
    specialty: "Gastroenterología clínica, diagnóstica y terapéutica",
    education: "Universidad Nacional Mayor de San Marcos",
    subspecialty: "Endoscopía digestiva avanzada",
    cpm: "60902",
    rne: "38393",
    image: "/images/medico-pose-1.jpeg",
    slug: "luis-enrique-lavado",
    gender: "male"
  },
  {
    id: 2,
    name: "Dr. Jorge Martínez",
    role: "Médico Gastroenterólogo",
    specialty: "Hepatología y enfermedades del hígado",
    education: "Universidad Peruana Cayetano Heredia",
    subspecialty: "Trasplante hepático y cirrosis",
    cpm: "58743",
    rne: "36201",
    image: "/images/medico-pose-2.jpeg",
    slug: "jorge-martinez",
    gender: "male"
  },
  {
    id: 3,
    name: "Dr. Carlos Rodríguez",
    role: "Médico Gastroenterólogo",
    specialty: "Endoscopía terapéutica avanzada",
    education: "Universidad Nacional Mayor de San Marcos",
    subspecialty: "Enfermedades hepatobiliares y CPRE",
    cpm: "62105",
    rne: "39847",
    image: "/images/medico-pose-3.jpeg",
    slug: "carlos-rodriguez",
    gender: "male"
  },
  {
    id: 4,
    name: "Dra. Patricia Salazar",
    role: "Médica Gastroenteróloga",
    specialty: "Enfermedades funcionales digestivas",
    education: "Universidad Peruana Cayetano Heredia",
    subspecialty: "Trastornos de motilidad gastrointestinal",
    cpm: "59821",
    rne: "37654",
    image: "/images/medico-pose-2.jpeg",
    slug: "patricia-salazar",
    gender: "female"
  },
  {
    id: 5,
    name: "Dra. Andrea Flores",
    role: "Médica Gastropediatra",
    specialty: "Gastropediatría y nutrición infantil",
    education: "Universidad Nacional Mayor de San Marcos",
    subspecialty: "Enfermedades digestivas pediátricas",
    cpm: "61489",
    rne: "38901",
    image: "/images/medico-pose-3.jpeg",
    slug: "andrea-flores",
    gender: "female"
  }
];

// Información de contacto para mostrar en el header
export const contactInfo = {
  address: 'Av. República de Panamá 1234, Miraflores, Lima',
  phone: '+51 1 234 5678',
  email: 'contacto@iped.pe',
  // Usa la variable de entorno si está disponible, de lo contrario un número de ejemplo
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '+51987654321',
};
