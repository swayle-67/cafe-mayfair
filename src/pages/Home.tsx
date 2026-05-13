import { motion } from 'motion/react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SteamEffect from '../components/SteamEffect';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="relative min-h-screen">
      <Navbar />
      <div className="grain-overlay"></div>

      {/* Hero Section */}
      <main className="relative h-screen w-full overflow-hidden">
        <div className="absolute inset-0">
          <img 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFvzhmiyT2XRXxXyV2CA939oSZU7-VFNEaxyOmHkn3XE6EreJGa_nocMoMijzOMzKrP1drcA_Z29MHZY-lKmVJO7OopEoO70OJPErh8UhI7SEsUZBSVJp0pXW0IympWQFn2awWSC3pnquhcoseGiTrF7ptqAttmrXyFWFjJqq6BibadPmwU9rQO_aOY0ipcgJAibUBGLv1xy9jWs18ZJ1CAV-fSKj4tpOAshRQvWK83-QfV0fFOjMylwe1h45p3JD3KKzpo1HdlZk" 
            alt="Cinematic Cafe Interior"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 hero-gradient"></div>
          <div className="absolute inset-0 bg-black/30"></div>
        </div>

        <SteamEffect />

        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="max-w-5xl space-y-8"
          >
            <span className="text-primary text-xs font-bold tracking-[0.4em] uppercase opacity-80 block mb-4">ESTABLISHED 1924</span>
            <h2 className="font-serif text-5xl md:text-8xl text-primary tracking-[0.2em] leading-tight uppercase font-bold text-glow">
              CAFE MAYFAIR
            </h2>
            <p className="font-serif text-xl md:text-2xl text-latte max-w-2xl mx-auto italic font-light tracking-wide">
              "An atmospheric escape for the discerning palate."
            </p>
            <div className="pt-12 flex flex-col md:flex-row items-center justify-center gap-6">
              <Link 
                to="/menu"
                className="bg-primary text-on-primary px-10 py-5 text-sm font-bold tracking-[0.2em] transition-all duration-500 hover:scale-[1.05] hover:shadow-[0_0_40px_rgba(229,193,140,0.2)] border border-primary uppercase"
              >
                EXPLORE THE MENU
              </Link>
              <Link 
                to="/heritage"
                className="bg-transparent text-primary border border-primary/30 px-10 py-5 text-sm font-bold tracking-[0.2em] transition-all duration-500 hover:bg-primary/10 hover:border-primary uppercase"
              >
                OUR STORY
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-60">
          <span className="text-[10px] tracking-[0.3em] uppercase">SCROLL</span>
          <div className="w-[1px] h-16 bg-gradient-to-b from-primary to-transparent"></div>
        </div>
      </main>

      {/* Bento Teaser Section */}
      <section className="bg-surface-dim py-24 lg:py-48 px-6 lg:px-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-12 gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="col-span-12 md:col-span-7 aspect-[16/9] relative overflow-hidden group rounded-lg"
          >
            <img 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDrzevioCnf8XaPm6y8ERqw3teFYHru2WZ704193rTQ6Pvz1nLjK-TY0qpFkpzhNcSxfKc9xWW3-jphdL12d4caFHcQKg-jtuhsOo4aawzYHVTkGuAXsbVRu7afVOuexP7MrSrS-WM6c-mDFBYhBZqr6Nj0oElUHGLYRt4r_ZjxQSD3P-plBS5ygnB6zJtI9aFSUTFZmNJ95ObGNY1ZRwAtfT518cIV5lOm4d7nLnZDWtOBwt2w6ZoSlxdZxnf1mDD889R3fLu1bvw" 
              alt="The Roast"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500"></div>
            <div className="absolute bottom-8 left-8">
              <h3 className="font-serif text-3xl text-primary mb-2">The Roast</h3>
              <p className="text-on-surface-variant max-w-xs text-sm">Sourced from private estates, roasted in small batches for unparalleled depth.</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="col-span-12 md:col-span-5 glass-card p-12 flex flex-col justify-center rounded-lg"
          >
            <span className="text-primary text-xs font-bold tracking-widest mb-6">ATMOSPHERE</span>
            <h3 className="font-serif text-4xl text-on-surface mb-6 leading-tight">A Sanctuary of Sound and Scent</h3>
            <p className="text-on-surface-variant mb-8 leading-relaxed">
              Designed to be a retreat from the city's cadence. Here, time slows down among velvet curtains and the soft hum of classic jazz.
            </p>
            <Link to="/heritage" className="inline-flex items-center text-primary text-xs font-bold tracking-widest gap-2 group">
              VIEW THE GALLERY 
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-2" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
