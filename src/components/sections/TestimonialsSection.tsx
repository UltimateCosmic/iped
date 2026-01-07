import TestimonialCard from '@/components/TestimonialCard';
import { testimonials } from '@/lib/data/home';

export default function TestimonialsSection() {
  return (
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
  );
}
