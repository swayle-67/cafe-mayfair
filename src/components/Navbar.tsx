import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Menu, ShoppingBag } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-transparent backdrop-blur-xl border-b border-white/10 shadow-[0_8px_32px_0_rgba(44,27,18,0.2)]">
      <div className="flex justify-between items-center px-6 lg:px-16 py-6 max-w-7xl mx-auto h-20">
        <div className="flex items-center gap-4 lg:gap-8">
          <button className="text-primary hover:scale-110 transition-transform">
            <Menu size={24} />
          </button>
          <nav className="hidden md:flex items-center gap-8">
            <Link 
              to="/" 
              className={`font-serif text-sm uppercase tracking-widest transition-colors duration-500 ${location.pathname === '/' ? 'text-primary font-bold' : 'text-on-surface-variant hover:text-primary'}`}
            >
              Home
            </Link>
            <Link 
              to="/menu" 
              className={`font-serif text-sm uppercase tracking-widest transition-colors duration-500 ${location.pathname === '/menu' ? 'text-primary font-bold' : 'text-on-surface-variant hover:text-primary'}`}
            >
              Menu
            </Link>
            <Link 
              to="/heritage" 
              className={`font-serif text-sm uppercase tracking-widest transition-colors duration-500 ${location.pathname === '/heritage' ? 'text-primary font-bold' : 'text-on-surface-variant hover:text-primary'}`}
            >
              Heritage
            </Link>
          </nav>
        </div>

        <div className="absolute left-1/2 -translate-x-1/2">
          <Link to="/" className="font-serif text-2xl lg:text-3xl text-primary tracking-tighter uppercase font-bold text-glow">
            MAYFAIR
          </Link>
        </div>

        <div className="flex items-center gap-4 lg:gap-8">
          <Link 
            to="/reserve" 
            className="hidden md:block bg-primary text-on-primary px-6 py-2.5 text-xs font-bold tracking-widest transition-all duration-300 hover:scale-102 hover:shadow-[0_0_20px_rgba(229,193,140,0.3)]"
          >
            RESERVE
          </Link>
          <button className="text-primary hover:scale-110 transition-transform">
            <ShoppingBag size={24} />
          </button>
        </div>
      </div>
    </header>
  );
}
