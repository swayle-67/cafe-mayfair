import { motion } from 'motion/react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Share2, Mail, MapPin } from 'lucide-react';

export default function Heritage() {
  return (
    <div className="relative min-h-screen">
      <Navbar />
      <div className="grain-overlay"></div>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            className="w-full h-full object-cover scale-110 brightness-50" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCWTLU8CY--jE79OTnlVuf9YQ0uJHUGlEZYjhKg8QX1k-fFHpMq-BkHU2B1mu1CdyKQL1hlXNPytK3Z6QOKPk2dpo3fpQvsl-rJUPUL65sBGoRBxDKar0fA6eWzrCXmd645D2bbg8aFBSBoeE3d8rTaC1A7tsRkJrDCdBqnd-A4VOeWJOV_F8b1mioVt444Emsz1HWRU3qdj8osWfVTlPOHH_aSfc6TUTUkj18FC7T9iO9njI8Rf1d1OQvuGGaQQv70bvpRfX1T_ZQ" 
            alt="Heritage Background"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-surface-dim/40 via-surface-dim/60 to-surface-dim"></div>
        </div>
        <div className="relative z-10 text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <span className="text-primary text-xs font-bold tracking-[0.4em] uppercase mb-8 block">Est. 1924</span>
            <h2 className="font-serif text-5xl md:text-8xl text-on-surface mb-12 max-w-5xl mx-auto leading-tight font-bold uppercase tracking-tight">
              The Soul of the Bean, <br/>The Heart of the City.
            </h2>
            <div className="w-20 h-px bg-primary mx-auto"></div>
          </motion.div>
        </div>
      </section>

      {/* Our Heritage Narrative */}
      <section className="relative py-32 lg:py-48 px-6 lg:px-16 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="md:col-span-7 relative"
        >
          <div className="aspect-[4/5] overflow-hidden rounded-lg shadow-2xl">
            <img 
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuArWicnvLdyWIBU-qNCtP-yO4X_9lyjff5JMNskO5OURU7S1YMAP9RtACoq8tHD0s0cd5jSUXLH56MJYfY4ecYPzIZWaIgeP-KWiNhv0Ro7_aGSvo4RK3aVDKDpaNR0AmqmqGCz27Pw8mj0CdUALosatrXZ6r9StnSfO3o9EZDiTT7Nu0EZqgpnhk6TnEdfzb52KGavq5lkeuXMX9UmjpHNnSJhTcGFdGZZlOsGvrdpFfLnJeCZnEAfJ5SoTzWIsj6WlqEHJkDJrjI" 
              alt="Artisan Roaster"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-12 -right-12 hidden lg:block w-80 glass-card p-10 rounded-lg">
            <span className="font-serif text-xl text-primary italic mb-6 block leading-relaxed">"A century of whispers in every cup."</span>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              Founded in the historic district of London, Cafe Mayfair began as a singular vision: to treat coffee not as a commodity, but as a fine art.
            </p>
          </div>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="md:col-span-5 space-y-8"
        >
          <h3 className="font-serif text-4xl lg:text-5xl text-on-surface mb-8 leading-tight font-bold uppercase">A Legacy of Elegance</h3>
          <p className="text-on-surface-variant text-base lg:text-lg leading-relaxed">
            Our journey began amidst the clatter of horse-drawn carriages and the quiet rustle of morning broadsheets. For over a century, Mayfair has stood as a sanctuary for those who appreciate the slower rhythms of life. We carry the secrets of generations in our blends, preserving the exact temperature and timing that define our signature roast.
          </p>
          <div className="flex gap-6 items-center pt-8 border-t border-white/5">
            <div className="w-16 h-px bg-primary/40"></div>
            <span className="text-xs font-bold uppercase tracking-widest text-primary">Our Heritage Story</span>
          </div>
        </motion.div>
      </section>

      {/* Quote Section */}
      <section className="h-[530px] flex items-center justify-center relative bg-surface-dim overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            className="w-full h-full object-cover grayscale" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAK_EDZme7TRiYfEb0EP_ZhmgAoDpqyA_aM0Nl7WAt90L_RSY7XhYFgWvK0Rom_sW57twDpyDAh1CZbWWbbG1ZtUY7GXU3__zeMzeaZykfUQW8ujKeRIMJZWMJRwQC9lIl8q-u2qwKKYwVutZqAlfBx3Sq2H0cuPw1EvLTJh5MT33R-lnV25rqTYoo8QKpDoDzJmj6D1LZJ3IT0vHOFXpqCuojfDiQC5g4dR4VzxIgctiXHfuxp-Dvbx5xAO9_pGmLQ_O72n2hb5Ow" 
            alt="Interior Blur"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 max-w-4xl px-6 text-center">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="font-serif text-3xl md:text-5xl italic text-primary leading-tight font-light"
          >
            "Coffee is the silent language of hospitality, spoken in a cup of bronze and steam."
          </motion.h2>
          <p className="mt-12 text-xs font-bold uppercase tracking-[0.4em] text-on-surface-variant">— Arthur Mayfair, Founder</p>
        </div>
      </section>

      {/* Architectural Echoes */}
      <section className="py-32 lg:py-48 px-6 lg:px-16 max-w-7xl mx-auto overflow-hidden">
        <div className="flex flex-col lg:flex-row gap-24 items-center">
          <div className="w-full lg:w-1/2 space-y-12">
            <h3 className="font-serif text-4xl lg:text-5xl text-on-surface leading-tight font-bold uppercase">Architectural Echoes</h3>
            <p className="text-on-surface-variant text-base lg:text-lg leading-relaxed">
              Designed by renowned architects to mirror the grandeur of early 20th-century Parisian salons, our space is an extension of our coffee's complexity. From the hand-carved mahogany panels to the velvet-draped alcoves, every corner of Mayfair is designed for the intimate conversation and the solitary reflection.
            </p>
            <div className="grid grid-cols-2 gap-12 pt-8 border-t border-primary/20">
              <div>
                <span className="font-serif text-3xl text-primary block mb-2 font-bold">1924</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Original Opening</span>
              </div>
              <div>
                <span className="font-serif text-3xl text-primary block mb-2 font-bold">240</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Artisan Details</span>
              </div>
            </div>
          </div>
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="aspect-[4/3] relative z-10 shadow-[0_64px_128px_-24px_rgba(44,27,18,0.4)] overflow-hidden rounded-lg">
              <img 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB7x0hHiHRL-eMwK-yk2omJ8bNEW98ZK_ZuAsePClkEEXcLqmujvy8KAeRerWSBTThhACChe7bYl1lHKU6vogGRZHGEvVGWCSNqJeyS4pSvSNyDFJRHN6tsXmFu1jHtzcY65fIuRuDKFgK40qWC5Dvc_9TQDweIuzwbVELco8TU9v9KSL7uqflbD7fznN7KBA-5QDZy6UMrsS3p2uCqfBDKzpHME_QgmhNYP1V9XoQyFYkaY6H8grQD1gRMILk4jF30aJBPH4etwxE" 
                alt="Cafe Architecture"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -top-8 -right-8 w-full h-full border border-primary/10 -z-0 rounded-lg"></div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
