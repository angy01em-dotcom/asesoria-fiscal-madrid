import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-serif text-5xl md:text-7xl leading-tight text-brand-primary mb-6">
              Expertos en <span className="italic">IRPF</span> y Planificación Fiscal en Madrid
            </h1>
            <p className="text-lg text-brand-primary/70 mb-8 max-w-lg leading-relaxed">
              Optimizamos su declaración de la renta con profesionalidad y cercanía. Asegure el mejor resultado para sus impuestos con nuestra asesoría especializada.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#contacto" className="inline-flex items-center gap-2 px-8 py-4 bg-brand-accent text-white rounded-full font-medium hover:bg-brand-accent/90 transition-all group">
                Solicitar Cita Previa
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#servicios" className="inline-flex items-center px-8 py-4 border border-brand-primary/20 text-brand-primary rounded-full font-medium hover:bg-brand-primary/5 transition-all">
                Ver Servicios
              </a>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative aspect-video lg:aspect-square rounded-2xl overflow-hidden shadow-2xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200&h=1200" 
              alt="Madrid Skyline Office"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-brand-primary/10 mix-blend-multiply" />
          </motion.div>
        </div>
      </div>
      
      {/* Background Decorative Element */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 -z-10 w-96 h-96 bg-brand-accent/5 blur-3xl rounded-full" />
    </section>
  );
}
