import { Scale } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-primary text-white py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Scale className="w-6 h-6 text-brand-accent" />
            <span className="font-serif text-xl font-semibold tracking-tight">
              Madrid <span className="text-brand-accent">Fiscal</span>
            </span>
          </div>
          
          <div className="text-white/60 text-sm text-center md:text-right">
            <p>© {new Date().getFullYear()} Asesoría Madrid Fiscal S.L. Todos los derechos reservados.</p>
            <p className="mt-1">Especialistas en IRPF en el centro de Madrid.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
