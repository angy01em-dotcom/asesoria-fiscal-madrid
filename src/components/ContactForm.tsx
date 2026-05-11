import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { Send, CheckCircle2 } from 'lucide-react';

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    
    const formData = new FormData(e.currentTarget as HTMLFormElement);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      subject: formData.get('subject'),
      message: formData.get('message'),
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setStatus('success');
      } else {
        throw new Error('Failed to send message');
      }
    } catch (error) {
      console.error('Error:', error);
      setStatus('idle');
      alert('Hubo un error al enviar el mensaje. Por favor, inténtelo de nuevo.');
    }
  };

  return (
    <section id="contacto" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-primary rounded-3xl overflow-hidden shadow-2xl">
          <div className="grid lg:grid-cols-2">
            <div className="p-12 lg:p-16 text-white bg-brand-primary relative overflow-hidden">
              <h2 className="font-serif text-4xl mb-6">Solicite Información</h2>
              <p className="text-white/70 mb-12 text-lg">
                Cuéntenos su caso y un experto en fiscalidad de nuestro equipo en Madrid se pondrá en contacto con usted en menos de 24 horas.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                    <Send className="w-5 h-5 text-brand-accent" />
                  </div>
                  <span>info@madridfiscal.es</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                    <svg className="w-5 h-5 text-brand-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <span>+34 912 345 678</span>
                </div>
              </div>
              
              {/* Decorative element */}
              <div className="absolute bottom-0 right-0 w-64 h-64 bg-brand-accent/10 blur-3xl -mb-32 -mr-32" />
            </div>
            
            <div className="p-12 lg:p-16 bg-white">
              {status === 'success' ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center"
                >
                  <CheckCircle2 className="w-16 h-16 text-green-500 mb-6" />
                  <h3 className="text-2xl font-semibold text-brand-primary mb-2">Mensaje Recibido</h3>
                  <p className="text-brand-primary/60">Nos pondremos en contacto con usted pronto.</p>
                  <button 
                    onClick={() => setStatus('idle')}
                    className="mt-8 text-brand-accent font-medium hover:underline"
                  >
                    Enviar otro mensaje
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-brand-primary/70 mb-2">Nombre Completo</label>
                      <input 
                        required
                        name="name"
                        type="text" 
                        className="w-full px-4 py-3 rounded-xl border border-brand-primary/10 focus:ring-2 focus:ring-brand-accent focus:border-transparent outline-none transition-all bg-brand-primary/5"
                        placeholder="Ej. Juan Pérez"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-brand-primary/70 mb-2">Email</label>
                      <input 
                        required
                        name="email"
                        type="email" 
                        className="w-full px-4 py-3 rounded-xl border border-brand-primary/10 focus:ring-2 focus:ring-brand-accent focus:border-transparent outline-none transition-all bg-brand-primary/5"
                        placeholder="juan@ejemplo.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-brand-primary/70 mb-2">Asunto</label>
                    <select name="subject" className="w-full px-4 py-3 rounded-xl border border-brand-primary/10 focus:ring-2 focus:ring-brand-accent focus:border-transparent outline-none transition-all bg-brand-primary/5 appearance-none">
                      <option>Declaración IRPF</option>
                      <option>Planificación Fiscal</option>
                      <option>Inspección Tributaria</option>
                      <option>Otros</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-brand-primary/70 mb-2">Mensaje</label>
                    <textarea 
                      required
                      name="message"
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl border border-brand-primary/10 focus:ring-2 focus:ring-brand-accent focus:border-transparent outline-none transition-all bg-brand-primary/5"
                      placeholder="Describa brevemente su consulta..."
                    ></textarea>
                  </div>
                  <button 
                    disabled={status === 'submitting'}
                    type="submit" 
                    className="w-full py-4 bg-brand-accent text-white font-medium rounded-xl hover:bg-brand-accent/90 transition-all disabled:opacity-50 disabled:cursor-wait flex items-center justify-center gap-2"
                  >
                    {status === 'submitting' ? 'Enviando...' : (
                      <>
                        Enviar Consulta
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
