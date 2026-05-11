import { motion } from 'motion/react';
import { Calculator, FileText, TrendingDown, Clock } from 'lucide-react';

const services = [
  {
    title: 'Declaración IRPF',
    description: 'Elaboración y revisión experta de su declaración de la renta para maximizar deducciones y beneficios.',
    icon: Calculator
  },
  {
    title: 'Planificación Fiscal',
    description: 'Estrategias personalizadas para optimizar su carga tributaria a corto y largo plazo.',
    icon: TrendingDown
  },
  {
    title: 'Revisión de Borradores',
    description: 'No acepte el borrador sin más. Analizamos cada detalle para evitar errores y omisiones costosas.',
    icon: FileText
  },
  {
    title: 'Procedimientos AEAT',
    description: 'Asistencia y representación ante la Agencia Tributaria en inspecciones o requerimientos.',
    icon: Clock
  }
];

export default function Services() {
  return (
    <section id="servicios" className="py-24 bg-brand-primary/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl text-brand-primary mb-4">Nuestros Servicios Especializados</h2>
          <div className="w-20 h-1 bg-brand-accent mx-auto" />
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-brand-primary/5 ring-1 ring-brand-primary/5"
            >
              <div className="w-12 h-12 bg-brand-accent/10 rounded-xl flex items-center justify-center mb-6">
                <service.icon className="w-6 h-6 text-brand-accent" />
              </div>
              <h3 className="text-xl font-semibold text-brand-primary mb-3">{service.title}</h3>
              <p className="text-brand-primary/70 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
