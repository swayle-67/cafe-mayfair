import { motion } from 'motion/react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { ShoppingBag, ArrowRight } from 'lucide-react';

export default function Menu() {
  const menuCategories = [
    { id: 'coffee', label: 'SIGNATURE COFFEE' },
    { id: 'patisserie', label: 'PATISSERIE' },
    { id: 'brunch', label: 'ARTISAN BRUNCH' },
  ];

  return (
    <div className="relative min-h-screen pt-32">
      <Navbar />
      <div className="grain-overlay"></div>

      {/* Hero Section */}
      <section className="px-6 lg:px-16 max-w-7xl mx-auto mb-24 lg:mb-32">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="md:col-span-8"
          >
            <span className="text-primary text-xs font-bold uppercase mb-6 block tracking-widest-xl">Established 1924</span>
            <h1 className="font-serif text-5xl md:text-7xl text-on-surface leading-none mb-6">
              A Curation of <span className="text-primary italic">Atmosphere</span> & Taste
            </h1>
          </motion.div>
          <motion.div 
             initial={{ opacity: 0, x: 30 }}
             animate={{ opacity: 1, x: 0 }}
             className="md:col-span-4 pb-4"
          >
            <p className="text-on-surface-variant text-lg max-w-xs leading-relaxed">
              Every ingredient is selected for its character, every cup poured with cinematic precision.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Sticky Category Toggle */}
      <section className="sticky top-20 z-40 bg-surface-dim/80 backdrop-blur-md py-6 border-b border-white/5 mb-24">
        <div className="px-6 lg:px-16 max-w-7xl mx-auto flex justify-center gap-8 md:gap-12">
          {menuCategories.map((cat) => (
            <a 
              key={cat.id} 
              href={`#${cat.id}`}
              className="text-xs font-bold text-on-surface-variant hover:text-primary transition-all duration-300 tracking-widest uppercase"
            >
              {cat.label}
            </a>
          ))}
        </div>
      </section>

      {/* Signature Coffee Section */}
      <section id="coffee" className="px-6 lg:px-16 max-w-7xl mx-auto mb-32 scroll-mt-32">
        <div className="flex items-center justify-between mb-12 border-b border-primary/20 pb-4">
          <h2 className="font-serif text-3xl lg:text-4xl text-primary uppercase">Signature Coffee</h2>
          <span className="text-on-surface-variant italic text-sm">Roasted in small batches</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <MenuCard 
            title="Velvet Cortado" 
            price="$6.50" 
            image="https://lh3.googleusercontent.com/aida-public/AB6AXuC482ZWy8P2fWEZSAXduy8D9X3vZad0k_ly2a_AANsZCuna3NxtJmvkXijkgaaeU-nl3FdVPCv0mv_OE7QKUPINJ9Vn9xyGHKDJm22y9yC9sGiC6GF8m3dQNkTGeusSt5Wnk9oQctmZvwWVz-_CArVL126RAvK0YWjIGgfG25EWRceouONdxML7m0osGpfIMaSXoCEQjH_3RT4xHbrITeM0tKPrt3tp0j7bYTZY0whxO_gBQftyHaC8GhHKJ1gZNeRx73IYdv2zbu4"
            description="Double shot of Ethiopian Yirgacheffe, cut with silk-textured micro-foam."
          />
          <div className="md:row-span-2 glass-card p-12 flex flex-col justify-end min-h-[400px] relative overflow-hidden group rounded-lg">
            <div className="absolute inset-0 z-0 opacity-40 group-hover:opacity-60 transition-opacity">
              <img 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAeO6MFy576iz3Zw-q-pl-x9rOEaDvnNZ-5g-zT6pmPPK6pzb79TQSbPk96M42h6PiYe_dklA0Tplx-k3Sm1xI61T6XwtuutBf4F6sfyGWBkJaEhzOT1snu289ht5sNPyxehSvp_eMpwiYy7Apn5skVHQegcnnx6FuHmrsGNgn_ut97x_yUxRO_nDcWe9fwxJ8jEY8GQQFCixa-TT8IDVIDpyCSEts1qMB3oWkEV4OOoYS8bzT6-9ggybHR0KZjvm39RHaizfx8KPM" 
                alt="Cold Brew"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="relative z-10">
              <span className="text-primary text-xs font-bold mb-2 block tracking-widest">HOUSE SPECIAL</span>
              <h3 className="font-serif text-3xl lg:text-4xl text-on-surface mb-8 leading-tight uppercase font-bold">Mayfair Midnight Cold Brew</h3>
              <p className="text-on-surface text-lg mb-8 leading-relaxed">18-hour slow steep, infused with Madagascar vanilla bean and a hint of dark cocoa.</p>
              <span className="font-serif text-2xl text-primary">$9.00</span>
            </div>
          </div>
          <MenuCard 
            title="The Ritual Espresso" 
            price="$4.50" 
            image="https://lh3.googleusercontent.com/aida-public/AB6AXuB0ym3A3TdJLV-9QEv9-vIXhmcGH7imks3-DzN_2os86IYrS_FPJjBwU-36mnWldM9oTJwuaYiMHb-44mW_qf0UTJRsHMOW2RXcwr1YatL3-bgOqfgyiIyodAznwcT4x9O2K3ojTf7ljnFm5nwQaAxNruYzeoKOEVxEkc0THEeJkqr7Y0Km4UV2yb0oVFu_xD9Xeau-L7CBMMxiTdxrgEDGr9kl32PHHxEA6joFO4XFFBcRbDjjMoBdZGnSCJm5IAVhXjnY5tveSJM"
            description="Intense, complex notes of plum and toasted almond. Served with sparkling water."
          />
        </div>
      </section>

      {/* Patisserie Section */}
      <section id="patisserie" className="px-6 lg:px-16 max-w-7xl mx-auto mb-32 scroll-mt-32">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-5 flex flex-col justify-center">
            <span className="text-secondary text-xs font-bold uppercase mb-8 block tracking-widest">From the Oven</span>
            <h2 className="font-serif text-4xl lg:text-6xl text-on-surface mb-16 uppercase font-bold">Patisserie</h2>
            <div className="space-y-12">
              <PatisserieItem title="Gold Leaf Croissant" price="$12" note="24-hour fermented dough, AOP butter, brushed with honey and 24k gold flakes." active />
              <PatisserieItem title="Tiramisu Éclair" price="$8.50" note="Espresso-soaked choux, mascarpone cream, dusted with dark Congolese cocoa." />
              <PatisserieItem title="Black Cherry Galette" price="$10" note="Flaky sea salt crust, macerated cherries, finished with fresh thyme." />
            </div>
          </div>
          <div className="md:col-span-7">
            <div className="relative h-full min-h-[600px] glass-card overflow-hidden rounded-lg">
              <img 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDMCQd1REIQb0vN5RoHvCKIKu5eD_zj-cPXrK0ayMugHJ6Tf8BBHLAOZSMx0rOyxikohrcb2vm2pL1pbtuxSXomAUtImSWAhfi2f1gl9_wunhGcbCFEHQGV6uUh9tV6ETt7QH0jWLmy_oSO-anYre6-NIo5hpE4IFkDF-EZz8KiBgP1hM81w5fvgvWFUW-hiykdSa0IBWdnlfTJyRHzRtKdxymQz_lnhy3774gXmiPQBAFfdn5L4H9lWwETVkqID-xFIN2qtfEyQos" 
                alt="Patisserie"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-dim via-transparent to-transparent"></div>
              <div className="absolute bottom-12 left-12 right-12">
                <p className="font-serif text-3xl md:text-4xl text-on-surface italic leading-relaxed">"The art of the crust is a science of the soul."</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Artisan Brunch Section */}
      <section id="brunch" className="px-6 lg:px-16 max-w-7xl mx-auto mb-32 scroll-mt-32">
        <div className="text-center mb-16 lg:mb-24">
          <span className="text-primary text-xs font-bold uppercase block mb-4 tracking-widest">Served until 2 PM</span>
          <h2 className="font-serif text-4xl lg:text-5xl text-on-surface uppercase font-bold">Artisan Brunch</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <BrunchCard 
            title="Truffle Benedict" 
            price="$24" 
            image="https://lh3.googleusercontent.com/aida-public/AB6AXuDUhGhHKwG_A_LxsyVV4i3ATQ5hqPGpYUO5Kj8ocNJoX8jwXiz_9cLHxTdqdZ2n1LcC9EhF9Su0RejMcudWf-yQEjOvZVgmoLmNGyeA-Tlv5iFaOajlBeYBhC3EymdfS-7SK3wWv88OyT6n_6uQKPHG9VpJwoTxjxNg20hmkyvHEv98pd36Qaar0NiQ9OM67Ph7Ba_hIXd62UcgPGz283NMDBb5w3ix-Pxd3k37s_mUWeYG_psflcYNX0WNfbSyS4iotxD2doRfDHo"
            description="Poached organic eggs, shaved black truffle, brown butter hollandaise on brioche."
          />
          <BrunchCard 
            title="Heirloom Avocado" 
            price="$18" 
            image="https://lh3.googleusercontent.com/aida-public/AB6AXuB4pex0fsUi_GaRwbAqhI3AYSoomd_vYKaaIySpmheQ-WIkuK0nN7WJcO3jBikDmHMx7EelVVb55Pf5d1glLjAupSYlhhZsBpkQsDGahwJ76QGJQ5EzFiewJx1TGmXAkxTtRVJOpb0zKjfTmANN6IOr9h4sHYdMDyBumhFZEHuqEEsuKQ2xBMawCaVZhe54l5WoJnrh8V9ua-OTnBcCh1GD5gNrPiQIsLfTz80I7Ls8mA3N-tfU77eu-bb6eL_FE-K1SThccfCyQVQ"
            description="Sourdough, whipped feta, spiced pepitas, and heirloom radish with chili oil."
          />
        </div>
      </section>

      {/* Floating Order Button */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="fixed bottom-12 right-6 lg:right-16 z-50"
      >
        <button className="group relative flex items-center gap-6 bg-primary px-8 py-4 rounded-full shadow-[0_16px_48px_rgba(229,193,140,0.3)] transition-all duration-500 hover:scale-105 active:scale-95">
          <span className="text-xs font-bold text-on-primary uppercase tracking-widest">PLACE ORDER</span>
          <div className="flex items-center justify-center bg-on-primary text-primary rounded-full w-10 h-10">
            <ShoppingBag size={20} />
          </div>
          <div className="absolute inset-0 rounded-full bg-primary/20 blur-xl -z-10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </button>
      </motion.div>

      <Footer />
    </div>
  );
}

function MenuCard({ title, price, image, description }: any) {
  return (
    <div className="group transition-all duration-500 hover:scale-[1.02]">
      <div className="aspect-[3/4] overflow-hidden bg-surface-container-low mb-6 rounded-lg">
        <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src={image} alt={title} referrerPolicy="no-referrer" />
      </div>
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-serif text-xl lg:text-2xl text-on-surface uppercase">{title}</h3>
        <span className="text-primary text-sm font-bold tracking-widest">{price}</span>
      </div>
      <p className="text-on-surface-variant text-sm leading-relaxed">{description}</p>
    </div>
  );
}

function PatisserieItem({ title, price, note, active = false }: any) {
  return (
    <div className={`border-l-2 pl-8 group ${active ? 'border-primary' : 'border-primary/20'}`}>
      <div className="flex justify-between items-center mb-2">
        <h4 className="font-serif text-xl lg:text-2xl text-on-surface group-hover:text-primary transition-colors uppercase">{title}</h4>
        <span className="text-primary text-sm font-bold">{price}</span>
      </div>
      <p className="text-on-surface-variant italic text-sm">{note}</p>
    </div>
  );
}

function BrunchCard({ title, price, image, description }: any) {
  return (
    <div className="glass-card p-8 flex gap-8 items-center group transition-all duration-500 hover:border-primary/40 rounded-lg">
      <div className="w-1/3 aspect-square overflow-hidden rounded-md">
        <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src={image} alt={title} referrerPolicy="no-referrer" />
      </div>
      <div className="w-2/3">
        <div className="flex justify-between items-baseline mb-2 gap-4">
          <h3 className="font-serif text-xl text-on-surface uppercase">{title}</h3>
          <span className="text-primary text-sm font-bold">{price}</span>
        </div>
        <p className="text-on-surface-variant text-xs lg:text-sm mb-6 leading-relaxed">{description}</p>
        <button className="text-[10px] font-bold text-primary border-b border-primary/40 pb-1 hover:border-primary transition-all tracking-widest uppercase">ORDER NOW</button>
      </div>
    </div>
  );
}
