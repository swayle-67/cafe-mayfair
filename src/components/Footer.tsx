import { Link } from 'react-router-dom';
import { Share2, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-surface-lowest relative w-full py-16 lg:py-24 border-t border-white/5">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 px-6 lg:px-16 max-w-7xl mx-auto">
        <div className="flex flex-col gap-6">
          <h4 className="font-serif text-3xl text-primary tracking-tighter">MAYFAIR</h4>
          <p className="text-on-surface-variant text-sm lg:text-base opacity-70 leading-relaxed max-w-xs">
            24 Berkley Square, Mayfair<br />
            London, W1J 6HT
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <h5 className="text-primary text-xs font-bold tracking-widest uppercase mb-4">Navigation</h5>
          <Link to="/menu" className="text-on-surface-variant hover:text-primary transition-colors duration-500">The Menu</Link>
          <Link to="/heritage" className="text-on-surface-variant hover:text-primary transition-colors duration-500">Our Story</Link>
          <Link to="/gallery" className="text-on-surface-variant hover:text-primary transition-colors duration-500">Gallery</Link>
          <Link to="/location" className="text-on-surface-variant hover:text-primary transition-colors duration-500">Location</Link>
        </div>

        <div className="flex flex-col gap-6 items-start md:items-end md:text-right">
          <div className="flex gap-6">
            <button className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer">
              <Share2 size={20} />
            </button>
            <button className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer">
              <Mail size={20} />
            </button>
            <button className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer">
              <MapPin size={20} />
            </button>
          </div>
          <p className="text-on-surface-variant text-[10px] tracking-[0.3em] mt-auto opacity-50 uppercase">
            © 2024 CAFE MAYFAIR. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  );
}
