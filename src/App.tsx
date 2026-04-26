/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  Menu, 
  X, 
  MapPin, 
  Phone, 
  Mail, 
  Instagram, 
  Facebook, 
  Star, 
  Calendar, 
  ChevronRight, 
  ChevronDown,
  ArrowRight,
  Wifi,
  Waves,
  Utensils,
  Camera,
  Heart,
  Trees,
  Compass
} from 'lucide-react';

// --- Components ---

const Navbar = ({ onBookNow }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Stay', href: '#stay' },
    { name: 'Experiences', href: '#experiences' },
    { name: 'Dining', href: '#dining' },
    { name: 'Weddings & Events', href: '#events' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-resort-cream/95 backdrop-blur-md py-4 luxury-shadow border-b border-resort-gold/10' 
          : 'bg-transparent py-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center text-resort-charcoal">
        <div className={`flex items-center gap-2 group cursor-pointer transition-colors ${
          isScrolled ? 'text-resort-charcoal' : 'text-white'
        }`}>
          <div className="flex flex-col items-center">
            <span className={`font-display text-2xl tracking-[0.2em] uppercase leading-none ${
              isScrolled ? 'text-resort-charcoal' : 'text-white'
            }`}>Giovanni</span>
            <span className={`font-serif text-sm tracking-[0.3em] uppercase mt-1 ${
              isScrolled ? 'text-resort-gold' : 'text-resort-gold'
            }`}>Village</span>
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className={`text-xs font-semibold tracking-widest uppercase transition-all hover:text-resort-gold ${
                isScrolled ? 'text-resort-charcoal' : 'text-white'
              }`}
            >
              {link.name}
            </a>
          ))}
          <button 
            onClick={onBookNow}
            className="bg-resort-gold hover:bg-resort-brown text-white px-8 py-3.5 text-xs font-semibold tracking-[0.2em] uppercase transition-all duration-300"
          >
            Book Now
          </button>
        </div>

        <button 
          className="lg:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className={isScrolled ? 'text-resort-charcoal' : 'text-white'} />
          ) : (
            <Menu className={isScrolled ? 'text-resort-charcoal' : 'text-white'} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-resort-beige border-b border-resort-gold/20 lg:hidden p-8 flex flex-col gap-6"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-sm font-semibold tracking-widest uppercase text-resort-charcoal hover:text-resort-gold"
              >
                {link.name}
              </a>
            ))}
            <button 
              onClick={() => { setIsMobileMenuOpen(false); onBookNow(); }}
              className="bg-resort-gold text-white px-8 py-4 text-xs font-semibold tracking-widest uppercase w-full"
            >
              Book Now
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const BookingWidget = ({ onBookNow }) => {
  return (
    <div className="w-full bg-white/10 backdrop-blur-xl border border-white/20 p-4 md:p-6 lg:p-8 luxury-shadow flex flex-col md:flex-row gap-4 md:items-end justify-center rounded-sm max-w-6xl mx-auto -mt-16 md:-mt-24 relative z-20">
      <div className="flex-1 space-y-2">
        <label className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/70">Check In</label>
        <div className="relative">
          <input 
            type="date" 
            className="w-full bg-white/5 border border-white/10 text-white p-3 text-sm focus:outline-none focus:border-resort-gold transition-colors appearance-none"
          />
          <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" />
        </div>
      </div>
      <div className="flex-1 space-y-2">
        <label className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/70">Check Out</label>
        <div className="relative">
          <input 
            type="date" 
            className="w-full bg-white/5 border border-white/10 text-white p-3 text-sm focus:outline-none focus:border-resort-gold transition-colors appearance-none"
          />
          <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" />
        </div>
      </div>
      <div className="flex-1 space-y-2">
        <label className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/70">Guests</label>
        <div className="relative">
          <select 
            defaultValue="2 Guests"
            className="w-full bg-white/5 border border-white/10 text-white p-3 text-sm focus:outline-none focus:border-resort-gold transition-colors appearance-none"
          >
            <option className="text-resort-charcoal">1 Guest</option>
            <option className="text-resort-charcoal">2 Guests</option>
            <option className="text-resort-charcoal">3 Guests</option>
            <option className="text-resort-charcoal">4 Guests</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" />
        </div>
      </div>
      <button 
        onClick={onBookNow}
        className="bg-resort-gold hover:bg-white hover:text-resort-gold text-white px-10 py-4 text-xs font-bold tracking-[0.2em] uppercase transition-all duration-300"
      >
        Check Availability
      </button>
    </div>
  );
};

const Hero = ({ onExplore }) => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 200]);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=2670&auto=format&fit=crop" 
          alt="Luxury Wildlife Resort" 
          className="w-full h-[120%] object-cover contrast-110"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-resort-charcoal/40 via-transparent to-resort-charcoal/60" />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center text-white space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="space-y-4"
        >
          <span className="text-xs font-bold tracking-[0.5em] uppercase text-resort-gold bg-white/10 backdrop-blur-sm px-6 py-2 rounded-full inline-block">
            Welcome to Paradise
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-9xl font-display leading-[0.9] tracking-tight">
            Luxury in the <br />
            <span className="font-serif italic font-light">Heart of Nature</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl font-serif text-white/80 leading-relaxed font-light">
            Bhopal’s premier wildlife resort, offering a bespoke experience where luxury meets the untamed beauty of the forest.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <button 
            onClick={onExplore}
            className="bg-white text-resort-charcoal px-10 py-4 text-xs font-bold tracking-[0.2em] uppercase hover:bg-resort-gold hover:text-white transition-all duration-300 w-full sm:w-auto"
          >
            Book Your Stay
          </button>
          <a 
            href="#stay"
            className="bg-transparent border border-white/40 text-white px-10 py-4 text-xs font-bold tracking-[0.2em] uppercase hover:bg-white/10 transition-all duration-300 backdrop-blur-sm w-full sm:w-auto inline-block text-center"
          >
            Explore Rooms
          </a>
        </motion.div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/50">Scroll To Discover</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-resort-gold to-transparent" />
      </motion.div>
    </section>
  );
};

const SectionHeader = ({ subtitle, title, description, dark = false }) => (
  <div className={`max-w-3xl mb-16 ${dark ? 'text-white' : 'text-resort-charcoal'}`}>
    <motion.span 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="text-xs font-bold tracking-[0.4em] uppercase text-resort-gold block mb-4"
    >
      {subtitle}
    </motion.span>
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.2 }}
      className={`text-4xl md:text-5xl lg:text-6xl font-display leading-[1.1] mb-6 ${dark ? 'text-white' : 'text-resort-charcoal'}`}
    >
      {title}
    </motion.h2>
    {description && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className={`text-lg font-serif leading-relaxed font-light ${dark ? 'text-white/70' : 'text-resort-charcoal/70'}`}
      >
        {description}
      </motion.p>
    )}
  </div>
);

const HighlightSection = ({ onSelect }) => {
  const items = [
    { name: 'Rooms & Suites', icon: <Trees />, img: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1000&auto=format&fit=crop' },
    { name: 'Dining', icon: <Utensils />, img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1000&auto=format&fit=crop' },
    { name: 'Wellness & Spa', icon: <Waves />, img: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1000&auto=format&fit=crop' },
    { name: 'Adventures', icon: <Compass />, img: 'https://images.unsplash.com/photo-1513504622081-0a4465d388f4?q=80&w=1000&auto=format&fit=crop' },
  ];

  return (
    <section id="highlights" className="py-24 px-6 md:px-12 bg-resort-beige">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group relative h-80 overflow-hidden rounded-sm luxury-shadow cursor-pointer"
            onClick={onSelect}
          >
            <img 
              src={item.img} 
              alt={item.name} 
              className="absolute inset-0 w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-resort-charcoal/30 group-hover:bg-resort-charcoal/10 transition-all" />
            <div className="absolute inset-0 p-8 flex flex-col justify-between">
              <div className="p-3 bg-white/10 backdrop-blur-md rounded-full w-fit text-white">
                {item.icon}
              </div>
              <div className="space-y-4">
                <h3 className="text-white text-xl font-display tracking-wide">{item.name}</h3>
                <div className="flex items-center gap-2 text-white/0 group-hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-300">
                  <span className="text-[10px] font-bold tracking-[0.2em] uppercase">Explore</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const StorySection = ({ onInquiry }) => {
  return (
    <section id="story" className="py-32 px-6 md:px-12 bg-resort-cream overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
        <div className="relative">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative z-10 aspect-[4/5] rounded-sm overflow-hidden luxury-shadow"
          >
            <img 
              src="https://images.unsplash.com/photo-1586500036706-41963de24d8b?q=80&w=2670&auto=format&fit=crop" 
              alt="Resort Story" 
              className="w-full h-full object-cover"
            />
          </motion.div>
          <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-resort-beige -z-0" />
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="absolute top-1/2 -left-20 -translate-y-1/2 z-20 hidden xl:block"
          >
            <div className="bg-white p-10 luxury-shadow space-y-4">
              <h4 className="font-serif italic text-3xl text-resort-gold">Our Legacy</h4>
              <p className="text-xs tracking-widest leading-loose uppercase text-resort-charcoal/60">
                Since 1982, we have been crafting <br /> memories for the soul.
              </p>
            </div>
          </motion.div>
        </div>

        <div className="space-y-10">
          <SectionHeader 
            subtitle="The Story of Giovanni Village"
            title="A Sanctuary For The Mind, Body, And Soul"
            description="Our journey began with a simple vision: to create a harmonious escape where modern luxury meets the raw beauty of nature. We believe in slow living, conscious experiences, and the power of stillness."
          />
          <div className="grid grid-cols-2 gap-8 py-8 border-y border-resort-gold/10">
            <div className="space-y-2">
              <span className="text-3xl font-display text-resort-charcoal">40+</span>
              <p className="text-[10px] font-bold tracking-widest uppercase text-resort-gold">Years of Heritage</p>
            </div>
            <div className="space-y-2">
              <span className="text-3xl font-display text-resort-charcoal">25</span>
              <p className="text-[10px] font-bold tracking-widest uppercase text-resort-gold">Signature Villas</p>
            </div>
          </div>
          <button 
            onClick={onInquiry}
            className="group flex items-center gap-4 text-resort-charcoal hover:text-resort-gold transition-colors"
          >
            <span className="text-xs font-bold tracking-[0.2em] uppercase">Learn More About Us</span>
            <div className="p-3 border border-resort-charcoal/20 group-hover:border-resort-gold rounded-full transition-colors">
              <ArrowRight className="w-4 h-4" />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};

const RoomSection = ({ onSelect }) => {
  const rooms = [
    { 
      name: 'Forest Canopy Suite', 
      price: '$450', 
      img: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=2670&auto=format&fit=crop',
      size: '85 sqm',
      view: 'Forest View'
    },
    { 
      name: 'Infinity Pool Villa', 
      price: '$850', 
      img: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?q=80&w=2670&auto=format&fit=crop',
      size: '150 sqm',
      view: 'Ocean View'
    },
    { 
      name: 'The Garden Retreat', 
      price: '$350', 
      img: 'https://images.unsplash.com/photo-1600585154340-be6199f7a096?q=80&w=2670&auto=format&fit=crop',
      size: '60 sqm',
      view: 'Zen Garden'
    },
  ];

  return (
    <section id="stay" className="py-32 px-6 md:px-12 bg-resort-beige">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between items-start gap-8 mb-16">
          <SectionHeader 
            subtitle="Accommodations"
            title="Elegance In Every Detail"
            description="Each of our 25 villas is uniquely designed to reflect the local heritage while providing world-class luxury and comfort."
          />
          <button 
            onClick={() => setIsInquiryOpen(true)}
            className="bg-resort-charcoal text-white px-10 py-4 text-xs font-bold tracking-[0.2em] uppercase hover:bg-resort-gold transition-all duration-300"
          >
            View All Rooms
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          {rooms.map((room, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-sm luxury-shadow mb-8">
                <img 
                  src={room.img} 
                  alt={room.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                />
                <div className="absolute top-6 left-6 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-2">
                    <Wifi className="w-3 h-3 text-resort-gold" />
                    <span className="text-[10px] font-bold text-resort-charcoal">Free WiFi</span>
                  </div>
                  <div className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-2">
                    <Utensils className="w-3 h-3 text-resort-gold" />
                    <span className="text-[10px] font-bold text-resort-charcoal">Butler Service</span>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 w-full p-8 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <button 
                    onClick={onSelect}
                    className="w-full bg-white text-resort-charcoal py-4 text-[10px] font-bold tracking-widest uppercase hover:bg-resort-gold hover:text-white transition-colors"
                  >
                    Select Dates
                  </button>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center text-[10px] font-bold tracking-widest uppercase text-resort-gold">
                  <span>{room.size} — {room.view}</span>
                  <span>From {room.price} / Night</span>
                </div>
                <h3 className="text-2xl font-display text-resort-charcoal group-hover:text-resort-gold transition-colors">{room.name}</h3>
                <p className="text-sm font-serif text-resort-charcoal/60 leading-relaxed italic">
                  Experience ultimate tranquility with bespoke interiors and panoramic views.
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WeddingSection = ({ onInquiry }) => {
  return (
    <section id="events" className="relative py-32 px-6 md:px-12 bg-resort-green overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-10">
        <img src="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2670&auto=format&fit=crop" alt="Decoration" className="w-full h-full object-cover" />
      </div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center relative z-10">
        <div className="space-y-10">
          <SectionHeader 
            subtitle="Weddings & Events"
            title="Begin Your Forever in Paradise"
            description="From intimate garden ceremonies to grand ballroom receptions, our dedicated events team will craft a celebration that is uniquely yours."
            dark
          />
          <div className="space-y-6">
            {[
              "Bespoke Catering Menu",
              "Dedicated Wedding Concierge",
              "Luxury Bridal Suite",
              "Exclusive Venue Locations"
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-4 text-white/80 group cursor-pointer">
                <div className="w-1.5 h-1.5 bg-resort-gold rounded-full group-hover:scale-150 transition-transform" />
                <span className="text-sm font-serif tracking-wide">{feature}</span>
              </div>
            ))}
          </div>
          <button 
            onClick={onInquiry}
            className="bg-resort-gold hover:bg-white hover:text-resort-gold text-white px-10 py-5 text-xs font-bold tracking-[0.2em] uppercase transition-all duration-300"
          >
            Download Wedding Brochure
          </button>
        </div>
        
        <div className="grid grid-cols-2 gap-6 h-[600px]">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="rounded-sm overflow-hidden h-full mt-12"
          >
            <img src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1000&auto=format&fit=crop" alt="Wedding 1" className="w-full h-full object-cover" />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="rounded-sm overflow-hidden h-full mb-12"
          >
            <img src="https://images.unsplash.com/photo-1606041008023-472dfb5e530f?q=80&w=1000&auto=format&fit=crop" alt="Wedding 2" className="w-full h-full object-cover" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const DiningSection = ({ onInquiry }) => {
  return (
    <section id="dining" className="py-32 px-6 md:px-12 bg-resort-cream">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20">
        <div className="lg:w-2/5 space-y-12">
          <SectionHeader 
            subtitle="Culinary Experience"
            title="A Taste Of Pure Excellence"
            description="Our chefs use locally sourced organic ingredients to create an unforgettable gastronomic journey that celebrates global flavors."
          />
          <div className="space-y-12">
            <div className="group cursor-pointer">
              <span className="text-[10px] font-bold tracking-widest uppercase text-resort-gold mb-2 block">The Signature Grill</span>
              <h3 className="text-3xl font-display group-hover:text-resort-gold transition-colors mb-4">Flame & Forest</h3>
              <p className="text-sm font-serif text-resort-charcoal/60 leading-relaxed italic">Fine dining overlooking the misty hills, featuring aged steaks and rare vintages.</p>
            </div>
            <div className="group cursor-pointer">
              <span className="text-[10px] font-bold tracking-widest uppercase text-resort-gold mb-2 block">Oceanfront Lounge</span>
              <h3 className="text-3xl font-display group-hover:text-resort-gold transition-colors mb-4">Azure Breeze</h3>
              <p className="text-sm font-serif text-resort-charcoal/60 leading-relaxed italic">Fresh seafood and tropical cocktails served with the rhythm of the waves.</p>
            </div>
          </div>
          <button 
            onClick={onInquiry}
            className="bg-resort-charcoal text-white px-10 py-4 text-xs font-bold tracking-[0.2em] uppercase hover:bg-resort-gold transition-all duration-300"
          >
            Reserve A Table
          </button>
        </div>

        <div className="lg:w-3/5 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-6">
            <div className="aspect-[4/3] rounded-sm overflow-hidden luxury-shadow">
              <img src="https://images.unsplash.com/photo-1550966841-3ee7adac1af8?q=80&w=1000&auto=format&fit=crop" alt="Food 1" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="aspect-[1/1] rounded-sm overflow-hidden luxury-shadow">
              <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1000&auto=format&fit=crop" alt="Food 2" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
          </div>
          <div className="pt-12 space-y-6">
            <div className="aspect-[1/1] rounded-sm overflow-hidden luxury-shadow">
              <img src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=1000&auto=format&fit=crop" alt="Food 3" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="aspect-[4/3] rounded-sm overflow-hidden luxury-shadow">
              <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1000&auto=format&fit=crop" alt="Food 4" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    { name: "Sophia Laurence", role: "Travel Blogger", text: "The most serene experience I have ever had. The attention to detail and the warmth of the staff is unmatched." },
    { name: "James Anderson", role: "CEO, Tech Corp", text: "A true masterclass in luxury hospitality. Every sunset view felt like a painting. I will definitely be back." },
    { name: "Elena Gilbert", role: "Wedding Planner", text: "We hosted a magical 3-day wedding here. The venue is breathtaking and the coordination was flawless." }
  ];

  return (
    <section className="py-32 px-6 md:px-12 bg-resort-beige">
      <div className="max-w-7xl mx-auto text-center">
        <SectionHeader 
          subtitle="Guest Reviews"
          title="Loved By Global Travelers"
          description="Don't just take our word for it—listen to the stories of those who have experienced the magic of Giovanni Village."
        />
        
        <div className="grid md:grid-cols-3 gap-10 mt-20">
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="p-12 bg-white rounded-sm luxury-shadow relative"
            >
              <div className="flex justify-center gap-1 mb-8">
                {[1, 2, 3, 4, 5].map(star => <Star key={star} className="w-4 h-4 fill-resort-gold text-resort-gold" />)}
              </div>
              <p className="font-serif italic text-xl text-resort-charcoal leading-relaxed mb-8">
                "{review.text}"
              </p>
              <div className="space-y-1">
                <h4 className="text-sm font-bold tracking-widest uppercase">{review.name}</h4>
                <p className="text-[10px] font-bold tracking-widest uppercase text-resort-gold">{review.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactStrip = () => {
  return (
    <section id="contact" className="py-20 bg-resort-charcoal text-white px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-center gap-10">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <a href="tel:+919039037302" className="flex items-center gap-4 hover:text-resort-gold transition-colors">
            <div className="p-4 bg-white/5 rounded-full">
              <Phone className="w-5 h-5 text-resort-gold" />
            </div>
            <div>
              <p className="text-[10px] font-bold tracking-widest uppercase text-white/50">Call Us</p>
              <p className="text-sm font-serif">+91 90390 37302</p>
            </div>
          </a>
          <a href="mailto:reservation@giovannivillage.com" className="flex items-center gap-4 hover:text-resort-gold transition-colors">
            <div className="p-4 bg-white/5 rounded-full">
              <Mail className="w-5 h-5 text-resort-gold" />
            </div>
            <div>
              <p className="text-[10px] font-bold tracking-widest uppercase text-white/50">Email</p>
              <p className="text-sm font-serif">reservation@giovannivillage.com</p>
            </div>
          </a>
          <a href="https://wa.me/919039037302" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 hover:text-resort-gold transition-colors">
            <div className="p-4 bg-resort-gold/20 rounded-full">
              <Phone className="w-5 h-5 text-resort-gold" />
            </div>
            <div>
              <p className="text-[10px] font-bold tracking-widest uppercase text-white/50">WhatsApp</p>
              <p className="text-sm font-serif">Quick Chat</p>
            </div>
          </a>
        </div>
        <div className="flex gap-6">
          <a href="#" className="p-4 bg-white/5 rounded-full hover:bg-resort-gold transition-colors">
            <Instagram className="w-5 h-5" />
          </a>
          <a href="#" className="p-4 bg-white/5 rounded-full hover:bg-resort-gold transition-colors">
            <Facebook className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="pt-32 pb-12 bg-resort-cream px-6 md:px-12 border-t border-resort-gold/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-20 mb-24">
          <div className="space-y-8">
            <div className="flex flex-col items-start gap-1">
              <span className="font-display text-2xl tracking-[0.2em] uppercase text-resort-charcoal">Giovanni</span>
              <span className="font-serif text-sm tracking-[0.3em] uppercase text-resort-gold">Village</span>
            </div>
            <p className="text-sm font-serif text-resort-charcoal/60 leading-relaxed italic">
              Redefining luxury through the lens of nature and conscious hospitality. Join us for a journey and rediscover yourself.
            </p>
          </div>

          <div>
            <h4 className="text-[10px] font-bold tracking-[0.3em] uppercase text-resort-charcoal mb-8">Navigation</h4>
            <ul className="space-y-4">
              {[{ name: 'Stay', href: '#stay' }, { name: 'Experiences', href: '#experiences' }, { name: 'Dining', href: '#dining' }, { name: 'Events', href: '#events' }, { name: 'Gallery', href: '#gallery' }, { name: 'Contact', href: '#contact' }].map(item => (
                <li key={item.name}>
                  <a href={item.href} className="text-sm font-serif text-resort-charcoal/60 hover:text-resort-gold transition-colors">{item.name}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-bold tracking-[0.3em] uppercase text-resort-charcoal mb-8">Quick Links</h4>
            <ul className="space-y-4">
              {['About Us', 'Contact', 'Gallery', 'Awards', 'Careers', 'Gift Cards'].map(item => (
                <li key={item}>
                  <a href="#" className="text-sm font-serif text-resort-charcoal/60 hover:text-resort-gold transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-8">
            <h4 className="text-[10px] font-bold tracking-[0.3em] uppercase text-resort-charcoal mb-8">Newsletter</h4>
            <p className="text-sm font-serif text-resort-charcoal/60 leading-relaxed">
              Subscribe to receive exclusive offers and seasonal stories from our sanctuary.
            </p>
            <div className="flex items-center border-b border-resort-gold/30 pb-2">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="bg-transparent text-sm font-serif focus:outline-none flex-1"
              />
              <button className="p-2">
                <ChevronRight className="w-4 h-4 text-resort-gold" />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-resort-gold/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] font-bold tracking-widest uppercase text-resort-charcoal/40">
            © 2024 Giovanni Village Resort. All Rights Reserved.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-[10px] font-bold tracking-widest uppercase text-resort-charcoal/40 hover:text-resort-gold">Privacy Policy</a>
            <a href="#" className="text-[10px] font-bold tracking-widest uppercase text-resort-charcoal/40 hover:text-resort-gold">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const GallerySection = () => {
  const images = [
    "https://images.unsplash.com/photo-1584132915807-fd1f5fbc078f?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1590001155093-a3c66ab0c3ff?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1000&auto=format&fit=crop",
  ];

  return (
    <section id="gallery" className="py-32 bg-resort-beige">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeader 
          subtitle="Social & Living"
          title="Captured Moments"
          description="A visual journey through the serene landscapes and architectural marvels of Giovanni Village."
        />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((img, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 0.98 }}
              className={`overflow-hidden rounded-sm luxury-shadow ${i % 3 === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}
            >
              <img src={img} alt={`Gallery ${i}`} className="w-full h-full object-cover aspect-square md:aspect-auto" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const InquiryModal = ({ isOpen, onClose }) => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      onClose();
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-resort-charcoal/80 backdrop-blur-md"
        onClick={onClose}
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative bg-resort-cream w-full max-w-2xl p-12 luxury-shadow rounded-sm overflow-hidden"
      >
        <button onClick={onClose} className="absolute top-6 right-6 text-resort-charcoal/40 hover:text-resort-gold transition-colors">
          <X className="w-6 h-6" />
        </button>
        
        <AnimatePresence mode="wait">
          {isSubmitted ? (
            <motion.div 
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-20 space-y-6"
            >
              <div className="w-20 h-20 bg-resort-gold rounded-full flex items-center justify-center mx-auto mb-6">
                <ChevronRight className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-4xl font-display text-resort-charcoal">Thank You</h2>
              <p className="text-lg font-serif text-resort-charcoal/60">Your inquiry has been sent successfully. Our team will reach out to you within 24 hours.</p>
            </motion.div>
          ) : (
            <motion.div key="form" exit={{ opacity: 0 }}>
              <div className="text-center mb-10">
                <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-resort-gold block mb-4">Reservation Inquiry</span>
                <h2 className="text-4xl font-display text-resort-charcoal">Plan Your Stay</h2>
              </div>

              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold tracking-widest uppercase text-resort-charcoal/40">Full Name</label>
                    <input required type="text" className="w-full bg-white border-b border-resort-gold/20 p-3 text-sm focus:outline-none focus:border-resort-gold transition-colors" placeholder="John Doe" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold tracking-widest uppercase text-resort-charcoal/40">Email Address</label>
                    <input required type="email" className="w-full bg-white border-b border-resort-gold/20 p-3 text-sm focus:outline-none focus:border-resort-gold transition-colors" placeholder="john@example.com" />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold tracking-widest uppercase text-resort-charcoal/40">Accommodation Type</label>
                  <select 
                    defaultValue="Forest Canopy Suite"
                    className="w-full bg-white border-b border-resort-gold/20 p-3 text-sm focus:outline-none focus:border-resort-gold transition-colors appearance-none"
                  >
                    <option>Forest Canopy Suite</option>
                    <option>Infinity Pool Villa</option>
                    <option>The Garden Retreat</option>
                    <option>Dining Reservation</option>
                    <option>Wedding Inquiry</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold tracking-widest uppercase text-resort-charcoal/40">Message / Special Requests</label>
                  <textarea rows={3} className="w-full bg-white border-b border-resort-gold/20 p-3 text-sm focus:outline-none focus:border-resort-gold transition-colors resize-none" placeholder="How can we make your stay memorable?" />
                </div>
                <button type="submit" className="w-full bg-resort-gold text-white py-5 text-xs font-bold tracking-[0.2em] uppercase hover:bg-resort-brown transition-all duration-300">
                  Submit Inquiry
                </button>
                <div className="pt-6 border-t border-resort-gold/10 flex flex-col items-center gap-4">
                  <p className="text-[10px] font-bold tracking-widest uppercase text-resort-charcoal/40 text-center">Or contact us instantly via</p>
                  <a 
                    href="https://wa.me/919039037302" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 bg-[#25D366] text-white px-8 py-3 rounded-full text-xs font-bold tracking-widest uppercase hover:opacity-100 opacity-90 transition-opacity w-full justify-center"
                  >
                    <Phone className="w-4 h-4 fill-white" />
                    WhatsApp Chat
                  </a>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default function App() {
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);

  return (
    <div className="relative">
      <Navbar onBookNow={() => setIsInquiryOpen(true)} />
      <main>
        <Hero onExplore={() => setIsInquiryOpen(true)} />
        <BookingWidget onBookNow={() => setIsInquiryOpen(true)} />
        <HighlightSection onSelect={() => setIsInquiryOpen(true)} />
        <StorySection onInquiry={() => setIsInquiryOpen(true)} />
        <RoomSection onSelect={() => setIsInquiryOpen(true)} />
        <ExperiencesSection onInquiry={() => setIsInquiryOpen(true)} />
        <WeddingSection onInquiry={() => setIsInquiryOpen(true)} />
        <DiningSection onInquiry={() => setIsInquiryOpen(true)} />
        <GallerySection />
        <Testimonials />
        <ContactStrip />
      </main>
      <Footer />
      <AnimatePresence>
        {isInquiryOpen && <InquiryModal isOpen={isInquiryOpen} onClose={() => setIsInquiryOpen(false)} />}
      </AnimatePresence>
    </div>
  );
}

const ExperiencesSection = ({ onInquiry }) => {
  const experiences = [
    { title: "Morning Safari", category: "Adventure" },
    { title: "Private Dinner", category: "Romance" },
    { title: "Sound Healing", category: "Wellness" },
    { title: "Cooking Class", category: "Culture" }
  ];

  return (
    <section id="experiences" className="py-32 px-6 md:px-12 bg-resort-cream overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          <div className="lg:w-1/2 relative">
            <div className="grid grid-cols-2 gap-4">
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="aspect-[3/4] rounded-sm overflow-hidden luxury-shadow"
              >
                <img src="https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=1000&auto=format&fit=crop" alt="Exp 1" className="w-full h-full object-cover" />
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="aspect-[3/4] rounded-sm overflow-hidden luxury-shadow mt-12"
              >
                <img src="https://images.unsplash.com/photo-1563823245349-e07ca1bba9ff?q=80&w=1000&auto=format&fit=crop" alt="Exp 2" className="w-full h-full object-cover" />
              </motion.div>
            </div>
            {/* Absolute element */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-resort-gold/10 backdrop-blur-3xl rounded-full -z-0" />
          </div>

          <div className="lg:w-1/2 space-y-12">
            <SectionHeader 
              subtitle="Signature Experiences"
              title="Memories That Linger Long After You Leave"
              description="Beyond luxury accommodation, we offer a curated collection of experiences that connect you deeper with nature and local culture."
            />
            
            <div className="space-y-0 flex flex-col">
              {experiences.map((exp, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="group flex items-center justify-between border-b border-resort-gold/20 py-8 cursor-pointer"
                >
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold tracking-widest uppercase text-resort-gold">{exp.category}</span>
                    <h4 className="text-3xl font-display group-hover:text-resort-gold transition-colors">{exp.title}</h4>
                  </div>
                  <div 
                    onClick={onInquiry}
                    className="w-12 h-12 border border-resort-gold/20 rounded-full flex items-center justify-center group-hover:bg-resort-gold group-hover:border-resort-gold transition-all"
                  >
                    <ChevronRight className="w-5 h-5 text-resort-charcoal group-hover:text-white transition-colors" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
