import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Scale } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-brand-primary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-2">
            <Scale className="w-8 h-8 text-brand-accent" />
            <span className="font-serif text-2xl font-semibold tracking-tight text-brand-primary">
              Madrid <span className="text-brand-accent">Fiscal</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#servicios" className="text-sm font-medium hover:text-brand-accent transition-colors">Servicios</a>
            <a href="#nosotros" className="text-sm font-medium hover:text-brand-accent transition-colors">Sobre Nosotros</a>
            <a href="#contacto" className="px-5 py-2.5 bg-brand-primary text-white text-sm font-medium rounded-full hover:bg-brand-primary/90 transition-all">
              Contactar
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
