import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { 
  Menu as MenuIcon, 
  X, 
  MapPin, 
  Phone, 
  Clock, 
  Star, 
  ChevronRight, 
  Instagram, 
  Facebook, 
  MessageCircle,
  Award,
  Users,
  Utensils,
  Leaf,
  Flame,
  ArrowRight
} from "lucide-react";
import { MENU_ITEMS, REVIEWS, GALLERY_IMAGES, MenuItem } from "./constants";

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Menu", href: "#menu" },
    { name: "Location", href: "#location" },
    { name: "Gallery", href: "#gallery" },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? "bg-luxury-black/90 backdrop-blur-lg py-4 shadow-2xl" : "bg-transparent py-8"}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <div className="flex flex-col">
            <span className={`font-display text-2xl tracking-widest leading-none ${isScrolled ? "text-luxury-gold" : "text-white"}`}>APUD JATUM</span>
            <span className={`font-sans text-[10px] tracking-[0.3em] uppercase ${isScrolled ? "text-white/60" : "text-white/80"}`}>Ristorante Pizzeria</span>
          </div>
        </motion.div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-12">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`text-sm font-bold uppercase tracking-[0.2em] transition-colors ${isScrolled ? "text-white/80 hover:text-luxury-gold" : "text-white/90 hover:text-white"}`}
            >
              {link.name}
            </motion.a>
          ))}
          <motion.a 
            href="#reserve"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`px-6 py-2 border text-[12px] font-bold uppercase tracking-widest transition-all ${
              isScrolled 
              ? "border-luxury-gold text-luxury-gold hover:bg-luxury-gold hover:text-luxury-black" 
              : "border-white/40 text-white hover:bg-white hover:text-luxury-black"
            }`}
          >
            Reserve Table
          </motion.a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(true)}>
          <MenuIcon size={24} />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            className="fixed inset-0 bg-luxury-black text-white z-[60] flex flex-col p-12"
          >
            <button className="absolute top-8 right-8" onClick={() => setIsMobileMenuOpen(false)}>
              <X size={32} />
            </button>
            <div className="mt-20 flex flex-col gap-8">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-4xl font-serif italic hover:text-luxury-gold transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#reserve" 
                className="mt-8 text-2xl text-luxury-gold border-b border-luxury-gold/30 pb-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Reserve a Table
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 200]);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-luxury-black">
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=2000" 
          alt="Gourmet Pizza Hero" 
          className="w-full h-[120%] object-cover"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      <div className="relative z-20 max-w-5xl mx-auto px-6 pt-32 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="block text-luxury-gold uppercase tracking-[0.5em] text-[10px] mb-8 font-medium">Authentic Sicilian Artistry</span>
          <h1 className="text-6xl md:text-8xl font-serif italic mb-8 leading-[1.1]">
            Authentic Sicilian <br /> 
            <span className="font-normal not-italic opacity-90">Gourmet Experience</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-white/80 font-light mb-12 leading-relaxed">
            Exclusive artisan pizzas, premium local ingredients, and unforgettable Italian hospitality in the heart of Sicily.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <motion.a 
              href="#menu"
              whileHover={{ scale: 1.05 }}
              className="px-10 py-5 bg-luxury-gold text-luxury-black text-xs uppercase tracking-widest font-semibold hover:bg-white transition-colors flex items-center gap-3"
            >
              Explore Menu <ArrowRight size={14} />
            </motion.a>
            <motion.a 
              href="#reserve"
              whileHover={{ scale: 1.05 }}
              className="px-10 py-5 border border-white/30 text-white text-xs uppercase tracking-widest font-semibold hover:bg-white hover:text-luxury-black transition-all"
            >
              Reserve a Table
            </motion.a>
          </div>
        </motion.div>

        {/* Badges */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-20 flex flex-wrap justify-center items-center gap-6 md:gap-12 opacity-60"
        >
          <div className="flex items-center gap-2">
            <Star size={16} className="text-luxury-gold fill-luxury-gold" />
            <span className="text-xs tracking-widest">4.9 RATING</span>
          </div>
          <div className="w-px h-8 bg-white/20" />
          <div className="flex items-center gap-2">
            <Award size={16} className="text-luxury-gold" />
            <span className="text-xs tracking-widest uppercase">Travelers' Choice 2025</span>
          </div>
          <div className="w-px h-8 bg-white/20" />
          <div className="flex items-center gap-2">
            <MapPin size={16} className="text-luxury-gold" />
            <span className="text-xs tracking-widest uppercase">Sicilia, Italy</span>
          </div>
        </motion.div>
      </div>

      {/* Floating Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 12, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3"
      >
        <span className="text-white/40 uppercase tracking-[0.3em] text-[8px]">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-luxury-gold to-transparent" />
      </motion.div>
    </section>
  );
};

const About = () => {
  const features = [
    { title: "Gourmet Pizza", icon: <Utensils size={20} /> },
    { title: "Seasonal Ingredients", icon: <Leaf size={20} /> },
    { title: "Traditional Cuisine", icon: <Award size={20} /> },
    { title: "Stone-Ground Flour", icon: <Flame size={20} /> },
    { title: "Artisan Desserts", icon: <Star size={20} /> },
    { title: "Sicilian Hospitality", icon: <Users size={20} /> },
  ];

  return (
    <section id="about" className="py-24 md:py-32 bg-luxury-ivory overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: Images */}
          <div className="relative group">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-[3/4] overflow-hidden rounded-sm luxury-shadow"
            >
              <img 
                src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1000" 
                alt="Restaurant interior" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-luxury-black/10 mix-blend-multiply" />
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-12 -right-12 w-2/3 aspect-square overflow-hidden border-[12px] border-luxury-ivory luxury-shadow"
            >
              <img 
                src="https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&q=80&w=800" 
                alt="Wood fired oven" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>

          {/* Right: Content */}
          <div className="flex flex-col">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-luxury-wine uppercase tracking-[0.4em] text-[10px] mb-6 block font-semibold">Our Heritage</span>
              <h2 className="text-5xl md:text-6xl font-serif italic mb-8 leading-tight">
                A Family Legacy of <br />
                <span className="not-italic opacity-90">Sicilian Craftmanship</span>
              </h2>
              <div className="space-y-6 text-luxury-black/70 font-light leading-relaxed text-lg italic">
                <p>
                  Located in the heart of San Cipirello, Apud Jatum is more than just a pizzeria—it's an exclusive creative sanctuary for authentic Sicilian flavors.
                </p>
                <p className="not-italic">
                  Our journey began with a simple mission: to elevate the humble pizza into a gourmet masterpiece. Using stone-ground flour and seasonal ingredients sourced directly from Sicilian farmers, our artisan chefs create concepts that push the boundaries of tradition while honoring our deep roots.
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
                {features.map((item, i) => (
                  <motion.div 
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex flex-col gap-3 p-4 border border-luxury-black/5 hover:border-luxury-gold/30 transition-all rounded-sm"
                  >
                    <div className="text-luxury-gold">{item.icon}</div>
                    <span className="text-[10px] uppercase tracking-widest font-semibold">{item.title}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const MenuSection = () => {
  const categories = ["Gourmet Pizzas", "Traditional Sicilian Dishes", "Seafood", "Artisan Desserts", "Wines", "Seasonal Specials"];
  const [activeCategory, setActiveCategory] = useState(categories[0]);

  const filteredItems = MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 bg-luxury-black text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-luxury-gold uppercase tracking-[0.5em] text-[10px] block mb-6"
          >
            The Culinary Collection
          </motion.span>
          <h2 className="text-5xl md:text-7xl font-serif italic mb-8">Refined Flavors</h2>
          
          <div className="flex flex-wrap justify-center gap-4 md:gap-8 mt-12 border-b border-white/10 pb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-xs uppercase tracking-[0.2em] transition-all relative ${
                  activeCategory === cat ? "text-luxury-gold" : "text-white/40 hover:text-white"
                }`}
              >
                {cat}
                {activeCategory === cat && (
                  <motion.div 
                    layoutId="activeTab"
                    className="absolute -bottom-8 left-0 w-full h-[1px] bg-luxury-gold"
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-12"
        >
          <AnimatePresence mode="wait">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden mb-6 aspect-square">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  {item.isChefRecommended && (
                    <div className="absolute top-4 left-4 glass-card px-3 py-1 rounded-full text-[8px] uppercase tracking-widest text-luxury-gold border-luxury-gold/50">
                      Chef Selected
                    </div>
                  )}
                  {item.tags?.map(tag => (
                    <div key={tag} className="absolute top-4 right-4 bg-luxury-wine px-3 py-1 rounded-full text-[8px] uppercase tracking-widest">
                      {tag}
                    </div>
                  ))}
                  <div className="absolute inset-0 bg-luxury-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-[10px] uppercase tracking-widest border border-white/40 px-6 py-3">View Details</span>
                  </div>
                </div>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-2xl font-serif italic text-white/90">{item.name}</h3>
                  <span className="text-luxury-gold font-display tracking-widest">{item.price}</span>
                </div>
                <p className="text-sm text-white/50 font-light leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-24 text-center">
            <p className="text-sm text-white/40 uppercase tracking-[0.2em] mb-8 italic">Full Wine & Craft Beer list available upon request</p>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              className="px-10 py-5 border border-luxury-gold text-luxury-gold text-xs uppercase tracking-widest font-semibold hover:bg-luxury-gold hover:text-luxury-black transition-all"
            >
              Download Full Menu (PDF)
            </motion.button>
        </div>
      </div>
    </section>
  );
};

const LocationSection = () => {
  return (
    <section id="location" className="relative py-24 bg-luxury-ivory overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <div className="relative z-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-luxury-black text-white p-12 lg:p-16 luxury-shadow relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10">
                <MapPin size={120} />
            </div>
            
            <span className="text-luxury-gold uppercase tracking-[0.4em] text-[10px] mb-8 block font-semibold">Visit Us</span>
            <h2 className="text-4xl md:text-5xl font-serif italic mb-10">In the Heart of <br />San Cipirello</h2>
            
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="w-12 h-12 flex-shrink-0 border border-white/10 flex items-center justify-center text-luxury-gold">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-white/40 mb-1">Address</p>
                  <p className="text-lg font-light">Corso Trento 55, 90040 <br /> San Cipirello, Sicilia, Italy</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 flex-shrink-0 border border-white/10 flex items-center justify-center text-luxury-gold">
                  <Clock size={20} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-white/40 mb-1">Service Hours</p>
                  <p className="text-lg font-light">Daily: 19:00 — 00:00</p>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-[10px] uppercase tracking-widest text-green-500">Open Tonight</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 flex-shrink-0 border border-white/10 flex items-center justify-center text-luxury-gold">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-white/40 mb-1">Contact</p>
                  <p className="text-lg font-light">+39 091 857 6188</p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex flex-col sm:flex-row gap-4">
              <button className="flex-1 px-8 py-5 bg-luxury-gold text-luxury-black text-[10px] uppercase tracking-widest font-bold hover:bg-white transition-colors">
                Get Directions
              </button>
              <button className="flex-1 px-8 py-5 border border-white/20 text-white text-[10px] uppercase tracking-widest font-bold hover:bg-white hover:text-luxury-black transition-all">
                Call Now
              </button>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="h-[600px] w-full rounded-sm overflow-hidden border border-luxury-black/5 luxury-shadow grayscale hover:grayscale-0 transition-all duration-1000"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3159.2736173004!2d13.1785552!3d37.9427778!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1319958044738545%3A0x6b6c0e5a8f0a8d5!2sRistorante%20Pizzeria%20Apud%20Jatum!5e0!3m2!1sen!2sit!4v1715582345678!5m2!1sen!2sit"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </motion.div>
      </div>
    </section>
  );
};

const ReviewsSection = () => {
    return (
      <section className="py-24 bg-luxury-ivory border-y border-luxury-black/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-luxury-wine uppercase tracking-[0.4em] text-[10px] mb-4 block">Testimonials</span>
            <h2 className="text-4xl md:text-5xl font-serif italic mb-6">Whispers of Delight</h2>
            <div className="flex items-center justify-center gap-3">
                <div className="flex gap-1">
                    {[1,2,3,4,5].map(i => <Star key={i} size={16} className="text-luxury-gold fill-luxury-gold" />)}
                </div>
                <span className="text-sm tracking-widest uppercase opacity-60">4.9/5 from 2,697+ Reviews</span>
            </div>
          </div>
  
          <div className="grid md:grid-cols-3 gap-8">
            {REVIEWS.map((review, i) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-10 luxury-shadow border border-luxury-black/5 relative"
              >
                <div className="absolute top-10 right-10 text-luxury-gold/10">
                    <MessageCircle size={48} />
                </div>
                <div className="flex items-center gap-4 mb-8">
                  <img src={review.avatar} alt={review.author} className="w-12 h-12 rounded-full border border-luxury-gold/20" />
                  <div>
                    <h4 className="text-sm font-semibold uppercase tracking-widest">{review.author}</h4>
                    <span className="text-[10px] text-luxury-black/40 uppercase tracking-widest">{review.date}</span>
                  </div>
                </div>
                <p className="text-luxury-black/70 italic font-light leading-relaxed mb-8">
                  "{review.text}"
                </p>
                <div className="flex gap-0.5">
                  {[...Array(review.rating)].map((_, idx) => (
                    <Star key={idx} size={12} className="text-luxury-gold fill-luxury-gold" />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <img 
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/Tripadvisor_Logo.svg/1024px-Tripadvisor_Logo.svg.png" 
                alt="TripAdvisor" 
                className="h-6 mx-auto opacity-30 grayscale brightness-0"
            />
          </div>
        </div>
      </section>
    );
  };

const GalleryGrid = () => {
    return (
      <section id="gallery" className="py-24 bg-white">
        <div className="max-w-[1600px] mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <span className="text-luxury-wine uppercase tracking-[0.4em] text-[10px] mb-4 block">Visual Journey</span>
              <h2 className="text-5xl md:text-6xl font-serif italic leading-tight">Artistic Dining Moments</h2>
            </div>
            <a href="#instagram" className="text-xs uppercase tracking-widest border-b border-luxury-black pb-2 flex items-center gap-3">
                Follow @ApudJatum <Instagram size={14} />
            </a>
          </div>
  
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {GALLERY_IMAGES.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
                className="relative group overflow-hidden rounded-sm"
              >
                <img src={img} alt={`Gallery ${i}`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-luxury-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-white text-[10px] uppercase tracking-widest border border-white/30 px-6 py-3">View Fragment</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    );
  };

const Reservation = () => {
    return (
      <section id="reserve" className="py-24 md:py-32 bg-luxury-black text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <img 
            src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=1500" 
            alt="bg texture" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <span className="text-luxury-gold uppercase tracking-[0.5em] text-[10px] block mb-8">Exclusive Access</span>
              <h2 className="text-5xl md:text-7xl font-serif italic mb-10 leading-tight">Secure Your Culinary <br/> <span className="not-italic opacity-90">Experience</span></h2>
              <p className="text-xl text-white/60 font-light leading-relaxed italic mb-12">
                Join us for an unforgettable evening in San Cipirello. We recommend booking at least 48 hours in advance for weekend service.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-6">
                    <div className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center text-luxury-gold"><Phone size={18}/></div>
                    <span className="text-xl font-light font-serif italic">+39 091 857 6188</span>
                </div>
                <div className="flex items-center gap-6">
                    <div className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center text-luxury-gold"><MessageCircle size={18}/></div>
                    <span className="text-sm uppercase tracking-widest text-white/60">WhatsApp Reservation Available</span>
                </div>
              </div>
            </div>
  
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="bg-white/5 backdrop-blur-xl p-10 md:p-14 border border-white/10 rounded-sm"
            >
              <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-white/40">Full Name</label>
                    <input type="text" placeholder="Giacomo Rossi" className="w-full bg-transparent border-b border-white/20 py-3 text-sm focus:border-luxury-gold outline-none transition-all placeholder:text-white/10" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-white/40">Guests</label>
                    <select className="w-full bg-transparent border-b border-white/20 py-3 text-sm focus:border-luxury-gold outline-none transition-all text-white/60 appearance-none">
                      <option>2 Guests</option>
                      <option>4 Guests</option>
                      <option>6 Guests</option>
                      <option>Large Group (8+)</option>
                    </select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-white/40">Date</label>
                    <input type="date" className="w-full bg-transparent border-b border-white/20 py-3 text-sm focus:border-luxury-gold outline-none transition-all text-white/60" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-white/40">Time</label>
                    <input type="time" defaultValue="20:00" className="w-full bg-transparent border-b border-white/20 py-3 text-sm focus:border-luxury-gold outline-none transition-all text-white/60" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/40">Special Requirements</label>
                  <textarea placeholder="Dietary restrictions, allergies, or special occasions..." rows={3} className="w-full bg-transparent border-b border-white/20 py-3 text-sm focus:border-luxury-gold outline-none transition-all placeholder:text-white/10" />
                </div>

                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-6 bg-luxury-gold text-luxury-black text-xs uppercase tracking-[0.3em] font-bold hover:bg-white transition-colors"
                >
                  Request Reservation
                </motion.button>
                <div className="text-center">
                    <p className="text-[10px] text-white/30 uppercase tracking-widest italic">A confirmation email will be sent within 2 hours</p>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    );
  };

const Footer = () => {
    return (
      <footer className="bg-luxury-black text-white pt-24 pb-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
            {/* Brand */}
            <div className="space-y-8">
                <div className="flex flex-col">
                    <span className="font-display text-3xl tracking-[0.2em] text-luxury-gold leading-none">APUD JATUM</span>
                    <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-white/60 mt-2">Ristorante Pizzeria</span>
                </div>
                <p className="text-sm text-white/40 font-light leading-relaxed italic">
                    Gourmet pizzeria in San Cipirello, dedicated to the art of Sicilian hospitality and creative pizza mastery.
                </p>
                <div className="flex gap-4">
                    <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-luxury-gold hover:border-luxury-gold transition-all"><Instagram size={18}/></a>
                    <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-luxury-gold hover:border-luxury-gold transition-all"><Facebook size={18}/></a>
                    <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-luxury-gold hover:border-luxury-gold transition-all"><MessageCircle size={18}/></a>
                </div>
            </div>

            {/* Links */}
            <div>
              <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold mb-10 text-white/40">Navigation</h4>
              <ul className="space-y-4">
                <li><a href="#about" className="text-sm text-white/60 hover:text-luxury-gold transition-colors">Our Story</a></li>
                <li><a href="#menu" className="text-sm text-white/60 hover:text-luxury-gold transition-colors">Culinary Collection</a></li>
                <li><a href="#location" className="text-sm text-white/60 hover:text-luxury-gold transition-colors">Live Location</a></li>
                <li><a href="#gallery" className="text-sm text-white/60 hover:text-luxury-gold transition-colors">Visual Gallery</a></li>
                <li><a href="#reserve" className="text-sm text-white/60 hover:text-luxury-gold transition-colors">Reservations</a></li>
              </ul>
            </div>

            {/* Hours */}
            <div>
              <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold mb-10 text-white/40">Operating Hours</h4>
              <ul className="space-y-4 text-sm text-white/60">
                <li className="flex justify-between"><span>Mon — Sun:</span> <span>19:00 — 00:00</span></li>
                <li className="flex justify-between"><span>Lunch:</span> <span>On Request</span></li>
                <li className="flex flex-col mt-6 italic text-[12px] text-luxury-gold/60">
                    *Reservations recommended for parties larger than 4.
                </li>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold mb-10 text-white/40">Contact</h4>
              <div className="space-y-6 text-sm text-white/60">
                <p>Corso Trento 55,<br/> San Cipirello, Sicilia</p>
                <p>+39 091 857 6188</p>
                <p className="text-luxury-gold underline underline-offset-4 cursor-pointer">info@apudjatum.it</p>
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-[10px] uppercase tracking-widest text-white/30">
              © 2026 Apud Jatum. All Rights Reserved.
            </p>
            <div className="flex gap-8 text-[10px] uppercase tracking-widest text-white/30">
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Cookie settings</a>
                <a href="#" className="hover:text-white transition-colors">Press Kit</a>
            </div>
          </div>
        </div>
      </footer>
    );
  };

export default function App() {
  return (
    <div className="bg-luxury-ivory">
      <Navbar />
      <Hero />
      <About />
      <MenuSection />
      <LocationSection />
      <ReviewsSection />
      <GalleryGrid />
      <Reservation />
      <Footer />

      {/* Floating CTA for Mobile */}
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="fixed bottom-6 left-6 right-6 z-40 md:hidden"
      >
        <button className="w-full py-4 bg-luxury-gold text-luxury-black text-xs uppercase tracking-[0.3em] font-bold luxury-shadow flex items-center justify-center gap-2">
            Reserve Now <ArrowRight size={14}/>
        </button>
      </motion.div>

      {/* WhatsApp Button */}
      <a 
        href="https://wa.me/390918576188" 
        target="_blank" 
        rel="noreferrer"
        className="fixed bottom-8 right-8 z-40 w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"
      >
        <MessageCircle size={28} />
      </a>
    </div>
  );
}
