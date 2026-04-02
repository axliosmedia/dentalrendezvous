/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, MapPin, Clock, Instagram, Facebook, Menu, X, Star, ChevronRight, Activity, Sparkles, Shield, Scissors, Stethoscope, MessageCircle } from 'lucide-react';
import { CLINIC_INFO } from './constants';
import * as Icons from 'lucide-react';

const IconWrapper = ({ name, className }: { name: string, className?: string }) => {
  const LucideIcon = (Icons as any)[name];
  return LucideIcon ? <LucideIcon className={className} /> : <Activity className={className} />;
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const whatsappNumber = CLINIC_INFO.phone.replace(/\D/g, '');

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Fixed Left Rail Text */}
      <div className="hidden lg:flex fixed left-0 top-0 h-full w-12 items-center justify-center z-40">
        <span className="rail-text text-[10px] font-bold tracking-[0.3em] uppercase text-slate-400/50 select-none">
          {CLINIC_INFO.name} — {CLINIC_INFO.tagline}
        </span>
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass-nav py-3' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2">
            <div className="flex flex-col">
              <span className="font-serif text-xl font-bold text-primary leading-none">{CLINIC_INFO.name}</span>
              <span className="text-[10px] uppercase tracking-widest text-accent font-bold">{CLINIC_INFO.doctorName}</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a href={`tel:${CLINIC_INFO.phone}`} className="btn-primary py-2 text-sm">
              Book Now
            </a>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-primary" onClick={() => setIsMenuOpen(true)}>
            <Menu size={28} />
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-white p-8 flex flex-col"
          >
            <div className="flex justify-end mb-12">
              <button onClick={() => setIsMenuOpen(false)} className="text-primary">
                <X size={32} />
              </button>
            </div>
            <div className="flex flex-col gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-3xl font-serif font-bold text-primary"
                >
                  {link.name}
                </a>
              ))}
              <a
                href={`tel:${CLINIC_INFO.phone}`}
                className="btn-primary text-center mt-4"
                onClick={() => setIsMenuOpen(false)}
              >
                Call Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] lg:min-h-screen flex items-center pt-24 lg:pt-32 pb-12 lg:pb-20 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {CLINIC_INFO.tagline && (
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-bold uppercase tracking-wider mb-6">
                <Sparkles size={14} />
                {CLINIC_INFO.tagline}
              </div>
            )}
            <h1 className="font-serif text-5xl lg:text-6xl xl:text-7xl text-primary font-bold leading-[1.1] mb-6">
              {CLINIC_INFO.heroHeadline}
            </h1>
            <p className="text-lg text-slate-600 mb-8 max-w-lg leading-relaxed">
              {CLINIC_INFO.subheadline}
            </p>
            
            <div className="flex flex-wrap gap-4 mb-12">
              <a href={`tel:${CLINIC_INFO.phone}`} className="btn-primary flex items-center gap-2">
                <Phone size={18} />
                {CLINIC_INFO.phone}
              </a>
              <a href="#services" className="btn-outline">
                Our Services
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative max-w-md md:max-w-xl lg:max-w-full mx-auto lg:mr-0"
          >
            <div className="aspect-[4/5] lg:aspect-square xl:aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl relative z-10">
              {CLINIC_INFO.heroImage ? (
                <img 
                  src={CLINIC_INFO.heroImage} 
                  alt="Clinic" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                  <Activity size={80} className="text-white/20" />
                </div>
              )}
            </div>
            <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-accent/20 rounded-full blur-3xl -z-10" />
            <div className="absolute -top-6 -right-6 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10" />
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { label: 'Patient Rating', value: CLINIC_INFO.rating, sub: 'Google Verified' },
              { label: 'Years Experience', value: CLINIC_INFO.yearsExperience, sub: 'Clinical Excellence' },
              { label: 'Patients Served', value: '500+', sub: 'Happy Smiles' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center md:text-left md:border-l border-slate-100 md:pl-8 first:border-0"
              >
                <p className="text-4xl font-serif font-bold text-primary mb-1">{stat.value}</p>
                <p className="text-sm font-bold text-slate-800 uppercase tracking-wide">{stat.label}</p>
                <p className="text-xs text-slate-400">{stat.sub}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="services" className="py-24 bg-bg-light">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl lg:text-5xl text-primary font-bold mb-4">Our Specialized Services</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              We offer a comprehensive range of dental treatments using the latest technology and a patient-first approach.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {CLINIC_INFO.services.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-card shadow-sm hover:shadow-xl transition-all group border border-slate-100"
              >
                <div className="w-14 h-14 bg-bg-light rounded-xl flex items-center justify-center text-accent mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                  <IconWrapper name={service.icon} className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">{service.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
                <a href={`tel:${CLINIC_INFO.phone}`} className="inline-flex items-center gap-2 text-accent font-bold text-xs uppercase tracking-wider hover:gap-3 transition-all">
                  Inquire Now <ChevronRight size={14} />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative max-w-sm mx-auto lg:ml-0"
            >
              <div className="aspect-square rounded-[2rem] overflow-hidden shadow-2xl relative z-10">
                {CLINIC_INFO.doctorPhoto ? (
                  <img 
                    src={CLINIC_INFO.doctorPhoto} 
                    alt={CLINIC_INFO.doctorName} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-full h-full bg-primary flex items-center justify-center text-white text-9xl font-serif">
                    {CLINIC_INFO.doctorName.split(' ').map(n => n[0]).join('').slice(-2)}
                  </div>
                )}
              </div>
              <div className="absolute -bottom-10 -right-10 bg-accent p-8 rounded-2xl shadow-xl z-20 hidden md:block">
                <p className="text-white font-serif text-3xl font-bold leading-none mb-1">{CLINIC_INFO.yearsExperience}</p>
                <p className="text-white/80 text-xs font-bold uppercase tracking-widest">Years of Excellence</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-serif text-4xl lg:text-5xl text-primary font-bold mb-2">Meet {CLINIC_INFO.doctorName}</h2>
              <p className="text-accent font-bold uppercase tracking-widest text-sm mb-8">Chief Dental Surgeon</p>
              
              <div className="space-y-6 text-slate-600 leading-relaxed">
                <p>{CLINIC_INFO.doctorBio1}</p>
                <p>{CLINIC_INFO.doctorBio2}</p>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                    <Shield size={20} />
                  </div>
                  <span className="text-sm font-bold text-primary">Certified Expert</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                    <Clock size={20} />
                  </div>
                  <span className="text-sm font-bold text-primary">Punctual Care</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-24 bg-bg-light">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="font-serif text-4xl lg:text-5xl text-primary font-bold mb-4">Patient Stories</h2>
              <p className="text-slate-600 max-w-xl">
                Don't just take our word for it. Here's what our patients have to say about their experience at Dental Rendezvous.
              </p>
            </div>
            <a href={CLINIC_INFO.googleReviewsLink} target="_blank" rel="noopener noreferrer" className="btn-outline whitespace-nowrap">
              View All Reviews
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {CLINIC_INFO.reviews.map((review, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-card shadow-sm border border-slate-100 flex flex-col"
              >
                <div className="flex items-center gap-1 text-amber-400 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="text-slate-600 italic mb-8 flex-grow">"{review.text}"</p>
                <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                  <span className="font-bold text-primary">{review.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section id="contact" className="py-24 bg-primary text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-accent/5 -skew-x-12 translate-x-1/4" />
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-serif text-4xl lg:text-6xl font-bold mb-6">Ready for a better dental experience?</h2>
              <p className="text-white/70 text-lg mb-10 max-w-lg">
                Book your unhurried consultation today and take the first step towards a healthier, more confident smile.
              </p>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <MapPin className="text-accent" />
                  </div>
                  <div>
                    <p className="font-bold mb-1">Our Location</p>
                    <p className="text-white/60 text-sm">{CLINIC_INFO.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <Clock className="text-accent" />
                  </div>
                  <div>
                    <p className="font-bold mb-1">Clinic Hours</p>
                    <p className="text-white/60 text-sm">{CLINIC_INFO.clinicHours}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-3xl p-10 text-primary shadow-2xl">
              <h3 className="text-2xl font-serif font-bold mb-6">Contact Us Directly</h3>
              <div className="space-y-4">
                <a href={`tel:${CLINIC_INFO.phone}`} className="flex items-center justify-between p-4 rounded-xl bg-bg-light hover:bg-accent/10 transition-colors group">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center">
                      <Phone size={20} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Call for Appointment</p>
                      <p className="font-bold">{CLINIC_INFO.phone}</p>
                    </div>
                  </div>
                  <ChevronRight className="text-slate-300 group-hover:text-accent transition-colors" />
                </a>
                <a href={CLINIC_INFO.googleMapsLink} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-4 rounded-xl bg-bg-light hover:bg-accent/10 transition-colors group">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Get Directions</p>
                      <p className="font-bold">Open in Google Maps</p>
                    </div>
                  </div>
                  <ChevronRight className="text-slate-300 group-hover:text-accent transition-colors" />
                </a>
              </div>
              <div className="mt-8 pt-8 border-t border-slate-100 text-center">
                <p className="text-sm text-slate-500 mb-4">Follow us for dental tips & updates</p>
                <div className="flex justify-center gap-4">
                  {CLINIC_INFO.socialLinks.facebook && (
                    <a href={CLINIC_INFO.socialLinks.facebook} className="w-12 h-12 rounded-full bg-bg-light flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all">
                      <Facebook size={20} />
                    </a>
                  )}
                  {CLINIC_INFO.socialLinks.instagram && (
                    <a href={CLINIC_INFO.socialLinks.instagram} className="w-12 h-12 rounded-full bg-bg-light flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all">
                      <Instagram size={20} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-bg-dark text-white py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 lg:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-accent rounded flex items-center justify-center text-white">
                  <Activity size={18} />
                </div>
                <span className="font-serif text-xl font-bold">{CLINIC_INFO.name}</span>
              </div>
              <p className="text-white/50 text-sm leading-relaxed mb-8">
                {CLINIC_INFO.tagline} Providing high-quality dental care with a focus on patient comfort and clinical excellence.
              </p>
              <div className="flex gap-4">
                {CLINIC_INFO.socialLinks.facebook && (
                  <a href={CLINIC_INFO.socialLinks.facebook} className="text-white/40 hover:text-accent transition-colors">
                    <Facebook size={20} />
                  </a>
                )}
                {CLINIC_INFO.socialLinks.instagram && (
                  <a href={CLINIC_INFO.socialLinks.instagram} className="text-white/40 hover:text-accent transition-colors">
                    <Instagram size={20} />
                  </a>
                )}
              </div>
            </div>

            <div>
              <h4 className="font-bold mb-6 text-accent uppercase tracking-widest text-xs">Quick Links</h4>
              <ul className="space-y-4 text-sm text-white/60">
                {navLinks.map(link => (
                  <li key={link.name}>
                    <a href={link.href} className="hover:text-white transition-colors">{link.name}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6 text-accent uppercase tracking-widest text-xs">Our Services</h4>
              <ul className="space-y-4 text-sm text-white/60">
                {CLINIC_INFO.services.slice(0, 4).map(service => (
                  <li key={service.title}>
                    <a href="#services" className="hover:text-white transition-colors">{service.title}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6 text-accent uppercase tracking-widest text-xs">Contact Info</h4>
              <ul className="space-y-4 text-sm text-white/60">
                <li className="flex items-start gap-3">
                  <MapPin size={16} className="shrink-0 text-accent" />
                  <span>{CLINIC_INFO.address}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={16} className="shrink-0 text-accent" />
                  <span>{CLINIC_INFO.phone}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Clock size={16} className="shrink-0 text-accent" />
                  <span>{CLINIC_INFO.clinicHours}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/30">
            <p>© {new Date().getFullYear()} {CLINIC_INFO.name}. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={`https://wa.me/${whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform active:scale-95"
        aria-label="Chat on WhatsApp"
      >
        <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>
    </div>
  );
}
