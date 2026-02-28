import React, { useState, useEffect } from 'react';
import { 
  Heart, 
  MessageCircle, 
  Sparkles, 
  MapPin, 
  Phone, 
  ArrowRight, 
  Menu, 
  X, 
  Star,
  Quote,
  Baby,
  BookOpen,
  Smile,
  Activity,
  Mic
} from 'lucide-react';

// --- DATA ---
const reviews = [
  {
    name: "Adil Fassi",
    text: "Beaucoup de compétences, beaucoup de gentillesse, de très bons résultats. Merci Ahlam.",
    date: "Il y a 22 semaines"
  },
  {
    name: "Imane M'rabet",
    text: "Excellente orthophoniste, sérieuse, compétente et très à l’écoute, Suivi de qualité, Une référence que je recommande sans hésitation.",
    date: "Il y a 22 semaines"
  },
  {
    name: "sakina ben sbih",
    text: "Je suis absolument ravie des séances avec AHLAM sa patience, sa gentillesse et son expertise ont rendu les progrès incroyablement gratifiants. Merci AHLAM.",
    date: "Il y a 22 semaines"
  },
  {
    name: "Randa Harrak",
    text: "Elle est compétente, très humaine et passionnée par son métier. Elle sait parfaitement accompagner les enfants. Je la recommande vivement !",
    date: "Il y a 22 semaines"
  },
  {
    name: "Al mandri Laila",
    text: "Professionnelle attentive, patiente et motivante. Je recommande vivement.",
    date: "Il y a 21 semaines"
  },
  {
    name: "Mehdi Mustfa",
    text: "La Meilleure orthophoniste, je recommande",
    date: "Il y a 21 semaines"
  }
];

const services = [
  {
    title: "Stimulation Précoce",
    description: "Intervention douce pour les retards de parole et de langage chez le jeune enfant, favorisant l'émergence de la communication.",
    color: "bg-[#FDEAEA]", // Soft Pink
    textColor: "text-[#D9534F]",
    icon: <Baby className="w-8 h-8" />
  },
  {
    title: "Troubles Apprentissages",
    description: "Accompagnement ciblé de la dyslexie et dysorthographie pour redonner confiance à l'enfant dans son parcours scolaire.",
    color: "bg-[#E6F3EB]", // Soft Green
    textColor: "text-[#4A8B63]",
    icon: <BookOpen className="w-8 h-8" />
  },
  {
    title: "Accompagnement TSA",
    description: "Prise en charge spécialisée et bienveillante pour développer la communication sociale et les interactions chez l'enfant.",
    color: "bg-[#EBF2FA]", // Soft Blue
    textColor: "text-[#5B88C6]",
    icon: <Star className="w-8 h-8" />
  },
  {
    title: "Guidance Parentale",
    description: "Parce que vous êtes le meilleur partenaire de votre enfant, nous vous conseillons pour stimuler son langage au quotidien.",
    color: "bg-[#FFF4E5]", // Soft Orange/Yellow
    textColor: "text-[#D98A3C]",
    icon: <Heart className="w-8 h-8" />
  },
  {
    title: "Aphasie (Adultes)",
    description: "Rééducation personnalisée du langage et de la communication suite à un AVC ou un traumatisme crânien.",
    color: "bg-[#F3E8FF]", // Soft Purple
    textColor: "text-[#8B5CF6]",
    icon: <Activity className="w-8 h-8" />
  },
  {
    title: "Troubles de la Voix",
    description: "Prise en charge des dysphonies et de la fatigue vocale chez l'adulte pour retrouver une voix saine et confortable.",
    color: "bg-[#E0F2FE]", // Soft Light Blue
    textColor: "text-[#0284C7]",
    icon: <Mic className="w-8 h-8" />
  }
];

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2D3748] overflow-x-hidden selection:bg-[#EED8C9] selection:text-[#2D3748]">
      {/* CSS personnalisé pour la typographie Serif (Style Boutique) et les animations */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,400;9..144,500;9..144,600&family=Nunito:wght@300;400;600;700&display=swap');
        
        h1, h2, h3, h4, .font-serif {
          font-family: 'Fraunces', serif;
        }
        
        body, p, a, button, .font-sans {
          font-family: 'Nunito', sans-serif;
        }

        .arch-shape {
          border-radius: 200px 200px 0 0;
        }

        .marquee-container {
          overflow: hidden;
          white-space: nowrap;
          width: 100%;
          background: #EED8C9;
          padding: 12px 0;
        }

        .marquee-content {
          display: inline-block;
          animation: marquee 30s linear infinite;
        }

        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .wave-divider {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          overflow: hidden;
          line-height: 0;
          transform: rotate(180deg);
        }

        .wave-divider svg {
          position: relative;
          display: block;
          width: calc(100% + 1.3px);
          height: 60px;
        }

        .wave-divider .shape-fill {
          fill: #FDFBF7;
        }
      `}</style>

      {/* --- NAVBAR --- */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-[#FDFBF7]/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          
          {/* Logo */}
          <div 
            className="flex items-center gap-3 cursor-pointer group" 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className="w-16 h-12 flex items-center justify-center group-hover:scale-105 transition-transform">
              {/* REMPLACEZ LE LIEN CI-DESSOUS PAR LE LIEN GOOGLE DRIVE DE VOTRE LOGO */}
              <img 
                src="VOTRE_LIEN_IMAGE_ICI" 
                alt="Logo Cabinet Ahlam" 
                className="w-full h-full object-contain mix-blend-multiply"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-2xl font-semibold text-[#2D3748] leading-none">Ahlam Raissouni</span>
              <span className="font-sans text-xs tracking-widest uppercase text-[#718096] mt-1 font-semibold">Orthophonie • Tétouan</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {['À propos', 'Services', 'Témoignages'].map((item) => (
              <button 
                key={item} 
                onClick={() => scrollToSection(item.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, '-'))}
                className="font-sans text-[#4A5568] hover:text-[#B86B4D] font-semibold text-lg transition-colors"
              >
                {item}
              </button>
            ))}
            <button 
              onClick={() => scrollToSection('contact')}
              className="bg-[#B86B4D] hover:bg-[#A05D42] text-white px-7 py-3 rounded-full font-sans font-bold transition-all shadow-md transform hover:-translate-y-0.5"
            >
              Prendre RDV
            </button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-[#2D3748]" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
          </button>
        </div>

        {/* Mobile Nav Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-[#FDFBF7] shadow-xl border-t border-[#EED8C9]/30 py-6 px-6 flex flex-col gap-4">
            {['À propos', 'Services', 'Témoignages', 'Contact'].map((item) => (
              <button 
                key={item} 
                onClick={() => scrollToSection(item.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, '-'))}
                className="text-left font-serif text-2xl text-[#2D3748] py-2 border-b border-[#EED8C9]/30"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* --- HERO SECTION --- */}
      <section className="pt-36 pb-20 lg:pt-48 lg:pb-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E6F3EB] text-[#4A8B63] text-sm font-bold font-sans tracking-wide mb-8 uppercase">
              <MapPin className="w-4 h-4" />
              Cabinet d'orthophonie à Tétouan
            </div>
            <h1 className="text-5xl lg:text-7xl font-serif text-[#2D3748] leading-[1.1] mb-6">
              Chaque enfant a une <span className="text-[#B86B4D] italic">voix unique.</span>
            </h1>
            <p className="text-xl text-[#4A5568] font-sans leading-relaxed mb-10 max-w-lg">
              Une thérapie orthophonique pédiatrique douce, ludique et hautement personnalisée. Nous aidons votre enfant à communiquer avec confiance dans un environnement paisible.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => scrollToSection('contact')}
                className="bg-[#B86B4D] hover:bg-[#A05D42] text-white px-8 py-4 rounded-full font-sans font-bold text-lg transition-all shadow-lg flex items-center justify-center gap-2 group"
              >
                Commencer le parcours
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            
            {/* Trust badge */}
            <div className="mt-12 flex items-center gap-4">
              <div className="flex -space-x-3">
                {[1,2,3].map(i => (
                  <div key={i} className="w-12 h-12 rounded-full border-4 border-[#FDFBF7] bg-[#EED8C9] flex items-center justify-center">
                    <Baby className="w-6 h-6 text-[#B86B4D]" />
                  </div>
                ))}
              </div>
              <div className="font-sans">
                <div className="flex text-[#F59E0B]">
                  {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-sm font-bold text-[#4A5568]">5.0/5 sur Google Avis</p>
              </div>
            </div>
          </div>

          {/* Hero Images - Arch Style */}
          <div className="relative h-[500px] lg:h-[600px] w-full flex justify-center lg:justify-end">
            {/* Main Arch */}
            <div className="w-[85%] max-w-[400px] h-full bg-[#EED8C9] arch-shape relative overflow-hidden border-8 border-white shadow-xl">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/10"></div>
              {/* Abstract representation replacing a real photo to keep the premium feel without missing assets */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-[#B86B4D] opacity-80 p-8 text-center">
                 <Heart className="w-24 h-24 mb-6" strokeWidth={1.5} />
                 <p className="font-serif text-2xl">Une approche centrée sur l'humain et l'enfant.</p>
              </div>
            </div>
            
            {/* Floating Element */}
            <div className="absolute bottom-12 -left-4 lg:left-0 bg-white p-6 rounded-2xl shadow-xl max-w-[220px] animate-bounce" style={{animationDuration: '4s'}}>
              <Sparkles className="w-8 h-8 text-[#D98A3C] mb-3" />
              <p className="font-serif font-semibold text-[#2D3748] leading-tight">Attention aux moindres détails.</p>
            </div>
          </div>

        </div>
      </section>

      {/* --- SCROLLING MARQUEE (SEO & Vibe) --- */}
      <div className="marquee-container font-sans font-bold text-[#B86B4D] text-lg tracking-widest uppercase relative z-10">
        <div className="marquee-content">
          {[...Array(3)].map((_, i) => (
            <span key={i} className="mx-4">
              ORTHOPHONISTE TÉTOUAN • RETARD DE LANGAGE • DYSLEXIE • BÉGAIEMENT • APHASIE • DYSPHONIE • TROUBLES D'ARTICULATION
            </span>
          ))}
        </div>
      </div>

      {/* --- WELCOME / ABOUT --- */}
      <section id="a-propos" className="py-24 lg:py-32 px-6 md:px-12 bg-white relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            <div className="order-2 lg:order-1 relative flex justify-center">
               <div className="w-[300px] h-[350px] lg:w-[400px] lg:h-[450px] bg-[#EBF2FA] rounded-[3rem] transform -rotate-3 relative p-4 border-4 border-white shadow-xl flex items-center justify-center overflow-hidden">
                 <img 
                    src="https://drive.google.com/uc?export=view&id=1J3FpBSoolYiJ9SNMLuRMR4hLNxdVKuaf" 
                    alt="Ahlam Raissouni - Orthophoniste diplômée" 
                    className="w-full h-full object-contain"
                 />
               </div>
            </div>

            <div className="order-1 lg:order-2">
              <h2 className="text-[#B86B4D] font-sans font-bold tracking-widest uppercase text-sm mb-4">À Propos de moi</h2>
              <h3 className="text-4xl lg:text-5xl font-serif text-[#2D3748] mb-8 leading-tight">
                Passionnée par l'humain, dévouée à l'enfance.
              </h3>
              <div className="space-y-6 font-sans text-lg text-[#4A5568] leading-relaxed">
                <p>
                  Bienvenue dans mon cabinet à Tétouan. Je crois profondément que la thérapie orthophonique doit être un moment de plaisir et de découverte, et non une contrainte.
                </p>
                <p>
                  <strong>Dotée d'un grand sens du détail</strong> et d'une nature paisible, j'accorde une importance vitale à la qualité de l'interaction avec chaque enfant. Mon objectif est de créer un espace de confiance où votre enfant se sentira écouté, compris et encouragé à chaque étape de ses progrès.
                </p>
                <p className="italic text-[#2D3748] font-serif text-xl border-l-4 border-[#EED8C9] pl-6 py-2 mt-8">
                  "Parce que bien communiquer, c'est s'ouvrir au monde."
                </p>
              </div>
            </div>

          </div>
        </div>
        
        {/* Decorative Wave at bottom */}
        <div className="wave-divider">
          <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
              <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="shape-fill"></path>
          </svg>
        </div>
      </section>

      {/* --- SERVICES --- */}
      <section id="services" className="py-24 lg:py-32 px-6 md:px-12 bg-[#FDFBF7]">
        <div className="max-w-7xl mx-auto text-center mb-20">
          <h2 className="text-[#B86B4D] font-sans font-bold tracking-widest uppercase text-sm mb-4">Notre Expertise</h2>
          <h3 className="text-4xl lg:text-5xl font-serif text-[#2D3748] max-w-2xl mx-auto">
            Comment nous pouvons vous aider
          </h3>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div 
              key={idx} 
              className={`${service.color} rounded-[2rem] p-8 transition-transform hover:-translate-y-2 duration-300 border border-white shadow-sm`}
            >
              <div className={`w-16 h-16 rounded-full bg-white flex items-center justify-center mb-8 shadow-sm ${service.textColor}`}>
                {service.icon}
              </div>
              <h4 className="font-serif text-2xl text-[#2D3748] mb-4">{service.title}</h4>
              <p className="font-sans text-[#4A5568] leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* --- TESTIMONIALS --- */}
      <section id="temoignages" className="py-24 lg:py-32 px-6 md:px-12 bg-[#EED8C9]/30 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-[#B86B4D] font-sans font-bold tracking-widest uppercase text-sm mb-4">Témoignages</h2>
            <h3 className="text-4xl lg:text-5xl font-serif text-[#2D3748]">
              Les mots doux de nos parents
            </h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.map((review, idx) => (
              <div 
                key={idx} 
                className="bg-white p-8 rounded-[2rem] shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow"
              >
                <div className="absolute top-0 left-0 w-full h-2 bg-[#B86B4D] opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="flex items-center gap-1 text-[#F59E0B] mb-6">
                  {[1, 2, 3, 4, 5].map(star => (
                    <Star key={star} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <p className="font-sans text-[#4A5568] text-lg leading-relaxed mb-8 relative z-10">
                  "{review.text}"
                </p>
                <div className="flex items-center gap-4 mt-auto">
                  <div className="w-12 h-12 rounded-full bg-[#FDFBF7] text-[#B86B4D] flex items-center justify-center font-serif text-xl border border-[#EED8C9]">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-serif font-bold text-[#2D3748]">{review.name}</p>
                    <p className="font-sans text-xs text-[#718096] uppercase tracking-wider">{review.date} • Google</p>
                  </div>
                </div>
                <Quote className="absolute -bottom-4 -right-4 w-24 h-24 text-[#FDFBF7] opacity-50 -z-0" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CONTACT / CTA --- */}
      <section id="contact" className="py-24 lg:py-32 px-6 md:px-12 bg-white">
        <div className="max-w-5xl mx-auto bg-[#2D3748] rounded-[3rem] p-10 lg:p-20 text-center relative overflow-hidden">
          {/* Background Decorative Circles */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-2xl"></div>
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#B86B4D]/20 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl"></div>

          <div className="relative z-10">
            <h2 className="text-4xl lg:text-6xl font-serif text-white mb-6">
              Prêt à faire le premier pas ?
            </h2>
            <p className="font-sans text-xl text-[#CBD5E0] max-w-2xl mx-auto mb-12 leading-relaxed">
              Contactez-nous pour planifier un bilan orthophonique. Nous sommes là pour répondre à vos questions et accompagner votre enfant à Tétouan.
            </p>
            
            <div className="flex flex-col md:flex-row justify-center items-center gap-6 mb-12">
              <a href="tel:+212697368696" className="flex items-center gap-3 bg-white text-[#2D3748] px-8 py-4 rounded-full font-sans font-bold text-lg hover:bg-[#FDFBF7] transition-colors w-full md:w-auto justify-center">
                <Phone className="w-5 h-5" />
                Appeler le Cabinet
              </a>
              <a href="https://api.whatsapp.com/send?phone=212697368696&text=Bonjour,%20je%20suis%20interess%C3%A9(e)%20par%20une%20consultation%20chez%20Cabinet%20d%27orthophonie%20Ahlam%20Raissouni" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 bg-transparent border-2 border-white/30 text-white px-8 py-4 rounded-full font-sans font-bold text-lg hover:bg-white/10 transition-colors w-full md:w-auto justify-center">
                <MessageCircle className="w-5 h-5" />
                Envoyer un message
              </a>
            </div>

            <div className="grid md:grid-cols-2 gap-8 text-left border-t border-white/10 pt-12 mt-12">
              <div className="flex items-start gap-4 text-white">
                <div className="bg-white/10 p-3 rounded-full"><MapPin className="w-6 h-6 text-[#EED8C9]" /></div>
                <div>
                  <h4 className="font-serif text-xl font-bold mb-2">Notre Cabinet</h4>
                  <p className="font-sans text-[#CBD5E0] leading-relaxed">
                    Av. Alger, Résidence Al Andalous, Tétouan, Maroc<br/>
                    <a href="https://maps.app.goo.gl/LjnTZfV1SSm58JQj8" target="_blank" rel="noopener noreferrer" className="text-[#EED8C9] hover:underline mt-1 inline-block">Voir l'itinéraire sur Google Maps</a>
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4 text-white">
                <div className="bg-white/10 p-3 rounded-full"><Sparkles className="w-6 h-6 text-[#EED8C9]" /></div>
                <div>
                  <h4 className="font-serif text-xl font-bold mb-2">Séances</h4>
                  <p className="font-sans text-[#CBD5E0] leading-relaxed">
                    Du Lundi au Vendredi<br/>
                    Adaptées au rythme de l'enfant.
                  </p>
                </div>
              </div>
            </div>

            {/* Map Integration */}
            <div className="mt-12 w-full h-64 md:h-80 rounded-[2rem] overflow-hidden border-2 border-white/10 relative group">
              <div className="absolute inset-0 bg-[#2D3748]/10 pointer-events-none group-hover:bg-transparent transition-colors z-10"></div>
              <iframe 
                src="https://maps.google.com/maps?q=Cabinet%20d'orthophonie%20Ahlam%20Raissouni,%20Tetouan&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                width="100%" 
                height="100%" 
                style={{border:0}} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Carte du cabinet"
                className="relative z-0"
              ></iframe>
              <a href="https://maps.app.goo.gl/LjnTZfV1SSm58JQj8" target="_blank" rel="noopener noreferrer" className="absolute bottom-4 right-4 bg-white text-[#2D3748] px-5 py-2.5 rounded-full font-sans font-bold text-sm shadow-xl flex items-center gap-2 hover:bg-[#FDFBF7] transition-all z-20 hover:scale-105">
                <MapPin className="w-4 h-4 text-[#B86B4D]" />
                Ouvrir dans Google Maps
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-[#FDFBF7] py-12 px-6 border-t border-[#EED8C9]/50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <span className="font-serif text-xl font-bold text-[#2D3748]">Ahlam Raissouni</span>
          </div>
          
          <div className="flex flex-wrap justify-center gap-6 font-sans text-sm font-bold text-[#4A5568]">
            <button onClick={() => scrollToSection('a-propos')} className="hover:text-[#B86B4D] transition-colors">À PROPOS</button>
            <button onClick={() => scrollToSection('services')} className="hover:text-[#B86B4D] transition-colors">SERVICES</button>
            <button onClick={() => scrollToSection('temoignages')} className="hover:text-[#B86B4D] transition-colors">AVIS</button>
            <button onClick={() => scrollToSection('contact')} className="hover:text-[#B86B4D] transition-colors">CONTACT</button>
          </div>
          
          <div className="font-sans text-[#718096] text-sm text-center md:text-right">
            <p>© {new Date().getFullYear()} Cabinet d'Orthophonie Ahlam Raissouni.</p>
          </div>
        </div>
      </footer>

    </div>
  );
}