import { motion } from 'motion/react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { LayoutGrid, ShoppingBag, MessageSquare, ChevronRight, MapPin } from 'lucide-react';

export default function Reservation() {
  return (
    <div className="relative min-h-screen pt-32 pb-24">
      <Navbar />
      <div className="grain-overlay"></div>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-16 mb-24">
        <div className="relative h-[530px] rounded-xl overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent z-10"></div>
          <img 
            className="w-full h-full object-cover grayscale-[0.2] brightness-75 transition-transform duration-1000 group-hover:scale-105" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD5t47YnY0eDu_SPb3n0A9sli9zGnGXBiw3Mtc4S7ZGweN4BLL2pBSmRDAKvfRgp4sM2Zx2IUB_u93xSTFi1iTniLypOHMEFVOPvhwQldNJl4XJOmAb_wprJNPeUwFqLSBx9iehEZ948Uk5ofKGArrGgwsWi3fjst86_b00wCVSDg-mfD9bwxEbwd0uhfQWlv6m0HI3emJvOhdBzuQL3BDEAp7EXEUr8u6OzwECZKdWSaLSDjGPGGkBg3G03fosA3YP3sEk1uKkqS0" 
            alt="Reservation Background" 
            referrerPolicy="no-referrer"
          />
          <div className="absolute bottom-12 left-12 z-20 max-w-2xl px-4 lg:px-0">
            <span className="text-primary text-xs font-bold uppercase mb-4 block tracking-[0.2em]">Exclusivity Guaranteed</span>
            <h2 className="font-serif text-4xl lg:text-6xl text-on-surface leading-tight mb-6 uppercase font-bold">
              Secure Your Seat at the <span className="text-primary italic">Mayfair Table</span>
            </h2>
            <p className="text-on-surface-variant text-base lg:text-lg max-w-lg leading-relaxed">
              Enter an environment defined by hushed conversations, premium comfort, and the finest roasts in London.
            </p>
          </div>
        </div>
      </section>

      {/* Reservation Form Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Form Content */}
        <div className="lg:col-span-7 space-y-12">
          <div>
            <h3 className="font-serif text-3xl lg:text-4xl text-primary mb-2 uppercase">Reservation Details</h3>
            <p className="text-on-surface-variant italic opacity-80 text-sm">Every detail is orchestrated for your arrival.</p>
          </div>

          <form className="space-y-12">
            {/* Table Selection */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <TableOption id="window" label="Window" sub="STREET VIEW" icon={<LayoutGrid size={24} />} defaultChecked />
              <TableOption id="lounge" label="Lounge" sub="QUIET PLUSH" icon={<div className="h-6 w-6 border-2 border-primary rounded-sm" />} />
              <TableOption id="bar" label="Bar" sub="ACTIVE PULSE" icon={<div className="h-6 w-6 border-b-2 border-primary" />} />
            </div>

            {/* Inputs Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
              <Field label="Full Name" placeholder="Arthur Morgan" type="text" />
              <Field label="Date of Visit" type="date" />
              <div className="relative">
                <label className="block text-primary text-xs font-bold uppercase mb-4 tracking-widest">Preferred Time</label>
                <select className="w-full bg-transparent border-b border-outline-variant focus:border-primary transition-colors py-4 px-0 text-on-surface focus:ring-0 appearance-none outline-none">
                  <option className="bg-surface-dim">09:00 AM</option>
                  <option className="bg-surface-dim">11:30 AM</option>
                  <option className="bg-surface-dim">02:00 PM</option>
                  <option className="bg-surface-dim">05:30 PM</option>
                  <option className="bg-surface-dim">08:00 PM</option>
                </select>
              </div>
              <Field label="Special Occasion" placeholder="Anniversary, Business meeting..." type="text" />
            </div>

            {/* Submit Button */}
            <div className="pt-8">
              <button 
                type="button"
                className="w-full md:w-auto px-16 py-6 bg-primary text-on-primary text-xs font-bold uppercase tracking-[0.3em] transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(229,193,140,0.3)] cursor-pointer"
              >
                Confirm Reservation
              </button>
            </div>
          </form>
        </div>

        {/* Right Sidebar */}
        <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-32">
          <div className="glass-card rounded-xl overflow-hidden p-1">
            <div className="aspect-square relative group cursor-crosshair">
              <img 
                className="w-full h-full object-cover brightness-50" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB44UDoCBrlXC7_ol60CnHdI4PcDOIF5XDcHGM8dmQJqqjAcJ3kT3mPKOZrLuwjFnky0lSDX8JRd8vkYA2280GiJbXS4xnh-x7BA94YNrYhFKDhlRCyAvspVjtpPY3UA4tEN_gEL861rzWYj5TtYVDoNh0RljdpHC9DnRoSoCNWvj8FDsYpYQZrCkql7bryx287THrZ0LSQaJ_CiLDs6nNptqwFMcPLdQQwBQtcYzNNpG3yziQAdMuNZbQoineGCk9L0odsuiC1QB4" 
                alt="Location Map"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center bg-black/40">
                <MapPin size={48} className="text-primary mb-4" />
                <h4 className="font-serif text-3xl text-on-surface mb-2">12 Bruton Lane</h4>
                <p className="text-on-surface-variant text-xs uppercase tracking-widest">Mayfair, London W1J 6QA</p>
              </div>
            </div>
          </div>

          <div className="glass-card p-10 rounded-xl flex items-center justify-between group cursor-pointer transition-all duration-500 hover:bg-primary/10">
            <div className="flex items-center gap-8">
              <div className="w-14 h-14 rounded-full border border-primary flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                <MessageSquare size={24} />
              </div>
              <div>
                <p className="font-serif text-xl lg:text-2xl text-on-surface">Cinematic Concierge</p>
                <p className="text-on-surface-variant text-[10px] uppercase tracking-widest font-bold">Direct Assistant Line</p>
              </div>
            </div>
            <ChevronRight size={20} className="text-primary group-hover:translate-x-2 transition-transform" />
          </div>
        </div>
      </section>
    </div>
  );
}

function TableOption({ id, label, sub, icon, defaultChecked }: any) {
  return (
    <label className="relative cursor-pointer group flex-1">
      <input 
        defaultChecked={defaultChecked} 
        className="peer sr-only" 
        name="table_type" 
        type="radio" 
        value={id}
      />
      <div className="glass-card p-8 rounded-lg text-center transition-all duration-500 peer-checked:border-primary peer-checked:bg-primary/5 hover:border-primary/50">
        <div className="text-primary mb-4 flex justify-center">{icon}</div>
        <span className="font-serif text-xl text-on-surface block mb-1 uppercase font-bold">{label}</span>
        <span className="text-[10px] text-on-surface-variant uppercase tracking-widest font-bold">{sub}</span>
      </div>
    </label>
  );
}

function Field({ label, placeholder, type }: any) {
  return (
    <div className="relative">
      <label className="block text-primary text-xs font-bold uppercase mb-2 tracking-widest">{label}</label>
      <input 
        className="w-full bg-transparent border-b border-outline-variant focus:border-primary transition-colors py-4 px-0 text-on-surface focus:ring-0 outline-none placeholder:text-surface-container-highest" 
        placeholder={placeholder} 
        type={type} 
      />
    </div>
  );
}
