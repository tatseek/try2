import React, { useState, useEffect, useRef } from 'react';
import { Phone, Trophy, CheckCircle, Calendar, Users, Award, Shield, MapPin, Mail, Clock, Star, Sparkles, Droplet, Bug } from 'lucide-react';

export default function PCSCareWebsite() {
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState({});
  const [heroAnimated, setHeroAnimated] = useState(false);
  const observerRef = useRef(null);

  useEffect(() => {
    setTimeout(() => setHeroAnimated(true), 100);

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('section[id]').forEach((section) => {
      observerRef.current?.observe(section);
    });

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      observerRef.current?.disconnect();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#F5F0E8] overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          -webkit-font-smoothing: antialiased;
        }

        /* Animations */
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(50px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes fadeInLeft {
          from { opacity: 0; transform: translateX(-50px); }
          to { opacity: 1; transform: translateX(0); }
        }

        @keyframes fadeInRight {
          from { opacity: 0; transform: translateX(50px); }
          to { opacity: 1; transform: translateX(0); }
        }

        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.85); }
          to { opacity: 1; transform: scale(1); }
        }

        @keyframes drawRoof {
          from { stroke-dashoffset: 1500; opacity: 0; }
          to { stroke-dashoffset: 0; opacity: 1; }
        }

        @keyframes drawWalls {
          from { stroke-dashoffset: 900; opacity: 0; }
          to { stroke-dashoffset: 0; opacity: 1; }
        }

        @keyframes drawDoor {
          from { opacity: 0; transform: scale(0.5); }
          to { opacity: 1; transform: scale(1); }
        }

        @keyframes drawWindow {
          from { opacity: 0; transform: scale(0.3); }
          to { opacity: 1; transform: scale(1); }
        }

        @keyframes drawCircle {
          from { stroke-dashoffset: 300; opacity: 0; }
          to { stroke-dashoffset: 0; opacity: 1; }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        @keyframes pulse {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.05); }
        }

        /* Rotating Particles Animation */
        @keyframes orbit1 {
          0% { transform: rotate(0deg) translateX(80px) rotate(0deg); }
          100% { transform: rotate(360deg) translateX(80px) rotate(-360deg); }
        }

        @keyframes orbit2 {
          0% { transform: rotate(60deg) translateX(100px) rotate(-60deg); }
          100% { transform: rotate(420deg) translateX(100px) rotate(-420deg); }
        }

        @keyframes orbit3 {
          0% { transform: rotate(120deg) translateX(90px) rotate(-120deg); }
          100% { transform: rotate(480deg) translateX(90px) rotate(-480deg); }
        }

        @keyframes orbit4 {
          0% { transform: rotate(180deg) translateX(110px) rotate(-180deg); }
          100% { transform: rotate(540deg) translateX(110px) rotate(-540deg); }
        }

        @keyframes orbit5 {
          0% { transform: rotate(240deg) translateX(95px) rotate(-240deg); }
          100% { transform: rotate(600deg) translateX(95px) rotate(-600deg); }
        }

        @keyframes orbit6 {
          0% { transform: rotate(300deg) translateX(105px) rotate(-300deg); }
          100% { transform: rotate(660deg) translateX(105px) rotate(-660deg); }
        }

        .particle-1 { animation: orbit1 15s linear infinite; }
        .particle-2 { animation: orbit2 18s linear infinite; }
        .particle-3 { animation: orbit3 20s linear infinite; }
        .particle-4 { animation: orbit4 17s linear infinite; }
        .particle-5 { animation: orbit5 22s linear infinite; }
        .particle-6 { animation: orbit6 19s linear infinite; }

        .animate-in { animation: fadeInUp 0.8s ease-out forwards; }
        .animate-fade-in-left { animation: fadeInLeft 0.9s ease-out forwards; }
        .animate-fade-in-right { animation: fadeInRight 0.9s ease-out forwards; }
        .animate-scale-in { animation: scaleIn 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
        .animate-float { animation: float 4s ease-in-out infinite; }
        .animate-pulse-slow { animation: pulse 3s ease-in-out infinite; }

        .delay-100 { animation-delay: 0.1s; opacity: 0; }
        .delay-200 { animation-delay: 0.2s; opacity: 0; }
        .delay-300 { animation-delay: 0.3s; opacity: 0; }
        .delay-400 { animation-delay: 0.4s; opacity: 0; }
        .delay-500 { animation-delay: 0.5s; opacity: 0; }
        .delay-600 { animation-delay: 0.6s; opacity: 0; }
        .delay-700 { animation-delay: 0.7s; opacity: 0; }
        .delay-800 { animation-delay: 0.8s; opacity: 0; }
        .delay-900 { animation-delay: 0.9s; opacity: 0; }
        .delay-1000 { animation-delay: 1s; opacity: 0; }

        .house-roof {
          stroke-dasharray: 1500;
          stroke-dashoffset: 1500;
          animation: drawRoof 1.2s ease-out forwards;
          animation-delay: 0.3s;
        }

        .house-walls {
          stroke-dasharray: 900;
          stroke-dashoffset: 900;
          animation: drawWalls 1s ease-out forwards;
          animation-delay: 0.6s;
        }

        .house-window {
          opacity: 0;
          animation: drawWindow 0.4s ease-out forwards;
        }

        .house-window-1 { animation-delay: 0.9s; }
        .house-window-2 { animation-delay: 1s; }

        .house-door {
          opacity: 0;
          animation: drawDoor 0.5s ease-out forwards;
          animation-delay: 1.1s;
        }

        .decorative-circle {
          stroke-dasharray: 300;
          stroke-dashoffset: 300;
          animation: drawCircle 1.5s ease-out forwards;
        }

        .circle-1 { animation-delay: 0.5s; }
        .circle-2 { animation-delay: 0.8s; }
        .circle-3 { animation-delay: 1.1s; }

        .gradient-button {
          background: linear-gradient(135deg, #FF6B2C 0%, #FF8850 100%);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
        }

        .gradient-button::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
          transition: left 0.5s;
        }

        .gradient-button:hover::before {
          left: 100%;
        }

        .gradient-button:hover {
          background: linear-gradient(135deg, #FF8850 0%, #FFB366 100%);
          transform: translateY(-2px);
          box-shadow: 0 15px 35px rgba(255, 107, 44, 0.4);
        }

        .nav-link {
          position: relative;
          transition: color 0.3s ease;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 0;
          height: 2px;
          background: #FF6B2C;
          transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .nav-link:hover::after {
          width: 100%;
        }

        .service-card {
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          border: 2px solid #E5E7EB;
          background: white;
        }

        .service-card:hover {
          transform: translateY(-10px);
          border-color: #FF6B2C;
          box-shadow: 0 25px 50px rgba(255, 107, 44, 0.15);
        }

        .service-card:hover .service-icon {
          background: #FF6B2C;
          color: white;
          transform: scale(1.15) rotate(5deg);
        }

        .service-icon {
          transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .testimonial-card {
          transition: all 0.3s ease;
          background: white;
        }

        .testimonial-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(255, 107, 44, 0.2);
        }

        .contact-card {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          border: 2px solid #E5E7EB;
        }

        .contact-card:hover {
          border-color: #FF6B2C;
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(255, 107, 44, 0.15);
        }

        .contact-card:hover .contact-icon {
          background: #FF6B2C;
          color: white;
          transform: scale(1.15);
        }

        .contact-icon {
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .form-input {
          transition: all 0.3s ease;
        }

        .form-input:focus {
          border-color: #FF6B2C;
          box-shadow: 0 0 0 4px rgba(255, 107, 44, 0.1);
          outline: none;
        }

        @media (max-width: 768px) {
          .hero-title { font-size: 2.75rem !important; }
          .hero-subtitle { font-size: 2.75rem !important; }
        }

        @media (max-width: 640px) {
          .hero-title { font-size: 2.25rem !important; }
          .hero-subtitle { font-size: 2.25rem !important; }
        }
      `}</style>

      {/* Fixed Navigation */}
      <nav className="bg-[#1A1A1A] text-white px-6 md:px-12 py-4 fixed w-full top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" className="flex-shrink-0">
              <path d="M20 5L15 10L20 15L25 10L20 5Z" fill="#FF6B2C"/>
              <path d="M10 15L5 20L10 25L15 20L10 15Z" fill="#FF6B2C"/>
              <path d="M30 15L25 20L30 25L35 20L30 15Z" fill="#FF6B2C"/>
              <path d="M20 25L15 30L20 35L25 30L20 25Z" fill="#FF6B2C"/>
            </svg>
            <div>
              <h1 className="text-xl md:text-2xl font-bold tracking-tight">PCS Care</h1>
              <p className="text-[#FF6B2C] text-xs font-medium">Since 2005</p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="nav-link text-sm font-medium">Home</a>
            <a href="#services" className="nav-link text-sm font-medium">Services</a>
            <a href="#about" className="nav-link text-sm font-medium">About Us</a>
            <a href="#testimonials" className="nav-link text-sm font-medium">Testimonials</a>
            <a href="#contact" className="nav-link text-sm font-medium">Contact</a>
          </div>

          <button className="gradient-button text-white px-6 py-2.5 rounded-lg text-sm font-bold shadow-lg">
            Get Free Quote
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-6 md:px-12 min-h-screen relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-7 relative z-10">
              <div className={`inline-flex items-center space-x-2.5 border-3 border-[#FF6B2C] rounded-full px-6 py-3 bg-white shadow-md ${heroAnimated ? 'animate-scale-in' : 'opacity-0'}`}>
                <Trophy className="w-5 h-5 text-[#FF6B2C]" strokeWidth={2.5} />
                <span className="text-[#FF6B2C] font-bold text-sm">Trusted Since 2005</span>
              </div>

              <div className="space-y-1">
                <h2 className={`hero-title text-6xl md:text-7xl lg:text-8xl font-extrabold text-[#1A1A1A] leading-[1.1] ${heroAnimated ? 'animate-fade-in-left delay-200' : 'opacity-0'}`}>
                  Professional
                </h2>
                <h2 className={`hero-subtitle text-6xl md:text-7xl lg:text-8xl font-extrabold text-[#FF6B2C] leading-[1.1] ${heroAnimated ? 'animate-fade-in-left delay-300' : 'opacity-0'}`}>
                  Cleaning &<br />Maintenance
                </h2>
              </div>

              <p className={`text-[#4A4A4A] text-base md:text-lg leading-relaxed max-w-xl ${heroAnimated ? 'animate-in delay-400' : 'opacity-0'}`}>
                PCS Care provides state-of-the-art cleaning services for office and home 
                using the best machinery and chemicals available. <span className="font-extrabold text-[#1A1A1A]">19+ years of experience</span> serving 
                Hyderabad, Bangalore, Mumbai, Pune, and Chennai.
              </p>

              <div className={`flex flex-col sm:flex-row items-start sm:items-center gap-4 ${heroAnimated ? 'animate-in delay-500' : 'opacity-0'}`}>
                <button className="gradient-button text-white px-9 py-4 rounded-xl font-bold text-base shadow-xl">
                  Request Free Quote
                </button>
                <a href="tel:+919392612314" className="flex items-center space-x-2.5 text-[#FF6B2C] font-bold hover:text-[#FF8850] transition-all group">
                  <Phone className="w-5 h-5" strokeWidth={2.5} />
                  <span>Call Now</span>
                </a>
              </div>

              <div className={`flex flex-wrap gap-5 pt-3 ${heroAnimated ? 'animate-in delay-600' : 'opacity-0'}`}>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-[#FF6B2C]" strokeWidth={2.5} />
                  <span className="text-[#4A4A4A] text-sm font-semibold">100% Satisfaction</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-[#FF6B2C]" strokeWidth={2.5} />
                  <span className="text-[#4A4A4A] text-sm font-semibold">Eco-Friendly</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-[#FF6B2C]" strokeWidth={2.5} />
                  <span className="text-[#4A4A4A] text-sm font-semibold">Insured</span>
                </div>
              </div>
            </div>

            {/* Right - House Illustration - CORRECTED PROPORTIONS */}
            <div className={`relative flex items-center justify-center ${heroAnimated ? 'animate-fade-in-right delay-700' : 'opacity-0'}`}>
              {/* Decorative Circles */}
              <svg className="absolute -top-12 right-8 w-36 h-36 animate-float" viewBox="0 0 100 100" style={{animationDelay: '0s'}}>
                <circle className="decorative-circle circle-1" cx="50" cy="50" r="45" stroke="#FF6B2C" strokeWidth="3" fill="none" />
              </svg>
              
              <svg className="absolute top-[35%] -left-20 w-28 h-28 animate-float" viewBox="0 0 100 100" style={{animationDelay: '1s'}}>
                <circle className="decorative-circle circle-2" cx="50" cy="50" r="40" stroke="#FF6B2C" strokeWidth="3" fill="none" />
              </svg>

              <svg className="absolute bottom-12 right-2 w-32 h-32 animate-float" viewBox="0 0 100 100" style={{animationDelay: '2s'}}>
                <circle className="decorative-circle circle-3" cx="50" cy="50" r="42" stroke="#FF6B2C" strokeWidth="3" fill="none" />
              </svg>

              {/* House SVG - FIXED PROPORTIONS */}
              <svg width="100%" height="450" viewBox="0 0 500 450" fill="none" className="mx-auto drop-shadow-2xl">
                {/* Base/Shadow */}
                <ellipse cx="250" cy="420" rx="160" ry="30" fill="#D4C4AB" opacity="0.5" className="animate-in delay-700" />
                
                {/* House Walls - More rectangular */}
                <rect x="150" y="220" width="300" height="200" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="5" className="house-walls" />
                
                {/* Roof */}
                <path d="M130 220 L250 110 L470 220 Z" fill="none" stroke="#FF6B2C" strokeWidth="8" strokeLinejoin="miter" className="house-roof" />
                <path d="M130 220 L250 110 L470 220 Z" fill="none" stroke="#1A1A1A" strokeWidth="5" strokeLinejoin="miter" className="house-walls" style={{animationDelay: '0.7s'}} />
                
                {/* Left Window */}
                <g className="house-window house-window-1" style={{transformOrigin: '220px 290px'}}>
                  <rect x="185" y="260" width="70" height="80" fill="#E8DCC8" stroke="#1A1A1A" strokeWidth="4" />
                  <line x1="220" y1="260" x2="220" y2="340" stroke="#1A1A1A" strokeWidth="4" />
                  <line x1="185" y1="300" x2="255" y2="300" stroke="#1A1A1A" strokeWidth="4" />
                </g>

                {/* Right Window */}
                <g className="house-window house-window-2" style={{transformOrigin: '345px 290px'}}>
                  <rect x="345" y="260" width="70" height="80" fill="#E8DCC8" stroke="#1A1A1A" strokeWidth="4" />
                  <line x1="380" y1="260" x2="380" y2="340" stroke="#1A1A1A" strokeWidth="4" />
                  <line x1="345" y1="300" x2="415" y2="300" stroke="#1A1A1A" strokeWidth="4" />
                </g>

                {/* Door */}
                <g className="house-door" style={{transformOrigin: '300px 370px'}}>
                  <rect x="275" y="340" width="50" height="80" rx="6" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="4" />
                  <circle cx="310" cy="380" r="4" fill="#1A1A1A" />
                </g>
              </svg>
            </div>
          </div>
        </div>

        {/* Background Gradient Blobs */}
        <div className="absolute top-[15%] left-5 w-72 h-72 bg-gradient-to-br from-[#FFE5D9] to-transparent rounded-full blur-3xl opacity-40 animate-pulse-slow"></div>
        <div className="absolute bottom-[20%] right-8 w-[500px] h-[500px] bg-gradient-to-tl from-[#FFF4E6] to-transparent rounded-full blur-3xl opacity-50 animate-pulse-slow" style={{animationDelay: '1.5s'}}></div>
      </section>

      {/* Stats Section - BLACK BACKGROUND WITH ORANGE TEXT */}
      <section className="bg-[#1A1A1A] text-white py-20 border-t-[5px] border-[#FF6B2C]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-12">
            <div className="text-center">
              <Calendar className="w-14 h-14 text-[#FF6B2C] mx-auto mb-5" strokeWidth={2} />
              <h3 className="text-5xl md:text-6xl font-extrabold mb-3 text-[#FF6B2C]">19+</h3>
              <p className="text-white text-sm font-medium">Years Experience</p>
            </div>
            <div className="text-center">
              <Users className="w-14 h-14 text-[#FF6B2C] mx-auto mb-5" strokeWidth={2} />
              <h3 className="text-5xl md:text-6xl font-extrabold mb-3 text-[#FF6B2C]">400+</h3>
              <p className="text-white text-sm font-medium">Corporate Clients</p>
            </div>
            <div className="text-center">
              <Award className="w-14 h-14 text-[#FF6B2C] mx-auto mb-5" strokeWidth={2} />
              <h3 className="text-5xl md:text-6xl font-extrabold mb-3 text-[#FF6B2C]">100%</h3>
              <p className="text-white text-sm font-medium">Satisfaction Rate</p>
            </div>
            <div className="text-center">
              <Shield className="w-14 h-14 text-[#FF6B2C] mx-auto mb-5" strokeWidth={2} />
              <h3 className="text-5xl md:text-6xl font-extrabold mb-3 text-[#FF6B2C]">5 Cities</h3>
              <p className="text-white text-sm font-medium">Pan India Service</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className={`text-5xl md:text-6xl font-extrabold mb-5 ${isVisible.services ? 'animate-in' : 'opacity-0'}`}>
              Our <span className="text-[#FF6B2C]">Services</span>
            </h2>
            <p className={`text-[#6B7280] text-lg md:text-xl max-w-3xl mx-auto ${isVisible.services ? 'animate-in delay-100' : 'opacity-0'}`}>
              Professional cleaning solutions for residential and commercial spaces
            </p>
          </div>

          {/* HORIZONTALLY ALIGNED CARDS IN ONE ROW */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">
            {[
              {
                icon: <svg className="w-9 h-9" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="0.5"><rect x="3" y="11" width="18" height="10" rx="2"/><path d="M3 11V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4"/></svg>,
                title: 'Sofa Cleaning',
                description: 'Deep cleaning and stain removal for all types of upholstery using state-of-the-art machinery.',
                features: ['Deep steam cleaning', 'Stain & odor removal', 'Fabric protection', 'Professional equipment']
              },
              {
                icon: <Droplet className="w-9 h-9" strokeWidth={2} />,
                title: 'Carpet Cleaning',
                description: 'Expert carpet shampooing for residential and commercial spaces with allergen removal.',
                features: ['Hot water extraction', 'Pet stain removal', 'Odor elimination', 'Quick drying process']
              },
              {
                icon: <Sparkles className="w-9 h-9" strokeWidth={2} />,
                title: 'Marble Polishing',
                description: '19+ years of professional marble polishing experience for residential and commercial properties.',
                features: ['Scratch removal', 'High-gloss finish', 'Sealing & protection', 'Floor restoration']
              },
              {
                icon: <Bug className="w-9 h-9" strokeWidth={2} />,
                title: 'Pest Control',
                description: 'Protect your office and home with 19+ years of pest control expertise and safe solutions.',
                features: ['Eco-friendly treatments', 'Complete inspection', 'Prevention plans', 'Licensed experts']
              }
            ].map((service, index) => (
              <div
                key={index}
                className={`service-card rounded-3xl p-9 ${isVisible.services ? 'animate-in' : 'opacity-0'}`}
                style={{animationDelay: `${(index + 2) * 100}ms`}}
              >
                <div className="service-icon w-20 h-20 bg-[#FFF4E6] rounded-full flex items-center justify-center text-[#FF6B2C] mb-7">
                  {service.icon}
                </div>
                <h3 className="text-2xl md:text-3xl font-extrabold text-[#1A1A1A] mb-4">{service.title}</h3>
                <p className="text-[#6B7280] mb-7 leading-relaxed text-[15px]">{service.description}</p>
                <ul className="space-y-3.5">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center text-sm text-[#4A4A4A]">
                      <CheckCircle className="w-5 h-5 text-[#FF6B2C] mr-3 flex-shrink-0" strokeWidth={2.5} />
                      <span className="font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section - WITH ROTATING PARTICLES */}
      <section id="about" className="py-24 px-6 md:px-12 bg-[#F5F0E8]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div className={`space-y-10 ${isVisible.about ? 'animate-fade-in-left' : 'opacity-0'}`}>
              <h2 className="text-5xl md:text-6xl font-extrabold leading-tight">
                Why Choose <span className="text-[#FF6B2C]">PCS Care?</span>
              </h2>
              <p className="text-[#6B7280] text-lg leading-relaxed">
                PCS Care was established with the aim of providing state-of-the-art 
                services to corporate and residential clients using the best machinery and 
                chemicals available. In an otherwise unorganized sector, we have 
                established ourselves as industry experts, presently serving more than 400 
                corporate and commercial establishments across Hyderabad, Bangalore, 
                Mumbai, Pune, and Chennai.
              </p>

              <div className="space-y-7">
                {[
                  {
                    icon: <Shield className="w-7 h-7" strokeWidth={2} />,
                    title: '19+ Years of Excellence',
                    description: 'Established in 2005, serving 400+ corporate and commercial establishments with state-of-the-art services.'
                  },
                  {
                    icon: <Award className="w-7 h-7" strokeWidth={2} />,
                    title: 'Industry Experts',
                    description: 'Team of professionals with expertise in commercial, industrial, and residential cleaning services.'
                  },
                  {
                    icon: <Sparkles className="w-7 h-7" strokeWidth={2} />,
                    title: 'Best Machinery & Chemicals',
                    description: 'Using international standard equipment and eco-friendly chemicals for superior results.'
                  },
                  {
                    icon: <CheckCircle className="w-7 h-7" strokeWidth={2} />,
                    title: 'Pan India Service',
                    description: 'Operating in 5 major cities: Hyderabad, Bangalore, Mumbai, Pune, and Chennai.'
                  }
                ].map((item, index) => (
                  <div key={index} className="flex items-start space-x-5">
                    <div className="w-14 h-14 bg-[#FF6B2C] rounded-full flex items-center justify-center flex-shrink-0 text-white shadow-lg">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#1A1A1A] mb-2">{item.title}</h3>
                      <p className="text-[#6B7280] leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side - Cleaning Supplies WITH ORBITING PARTICLES */}
            <div className={`relative flex items-center justify-center ${isVisible.about ? 'animate-fade-in-right delay-400' : 'opacity-0'}`}>
              {/* Particle Container */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-full h-full flex items-center justify-center">
                  {/* Orbiting particles */}
                  <div className="particle-1 absolute w-3 h-3 bg-[#FF6B2C] rounded-full opacity-60"></div>
                  <div className="particle-2 absolute w-2.5 h-2.5 bg-[#FF8850] rounded-full opacity-50"></div>
                  <div className="particle-3 absolute w-3.5 h-3.5 bg-[#FF6B2C] rounded-full opacity-70"></div>
                  <div className="particle-4 absolute w-2 h-2 bg-[#FFB366] rounded-full opacity-60"></div>
                  <div className="particle-5 absolute w-3 h-3 bg-[#FF8850] rounded-full opacity-55"></div>
                  <div className="particle-6 absolute w-2.5 h-2.5 bg-[#FF6B2C] rounded-full opacity-65"></div>
                </div>
              </div>

              {/* HORIZONTALLY ALIGNED Cleaning Supplies */}
              <svg width="100%" height="400" viewBox="0 0 600 400" fill="none" className="relative z-10">
                {/* Spray Bottle */}
                <g className="animate-scale-in delay-600" style={{transformOrigin: '150px 230px'}}>
                  <rect x="120" y="190" width="60" height="130" rx="10" fill="#FF6B2C" stroke="#1A1A1A" strokeWidth="3" />
                  <rect x="137" y="155" width="26" height="40" rx="5" fill="#1A1A1A" stroke="#1A1A1A" strokeWidth="2" />
                  <circle cx="150" cy="143" r="10" fill="#FF8850" stroke="#1A1A1A" strokeWidth="2" />
                  <rect x="135" y="230" width="30" height="4" fill="#FFFFFF" opacity="0.4" rx="2" />
                </g>

                {/* Cleaning Bucket */}
                <g className="animate-scale-in delay-700" style={{transformOrigin: '300px 250px'}}>
                  <ellipse cx="300" cy="220" rx="55" ry="18" fill="#1A1A1A" />
                  <path d="M245 220 L245 310 Q245 335 270 335 L330 335 Q355 335 355 310 L355 220 Z" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="4" />
                  <ellipse cx="300" cy="220" rx="48" ry="14" fill="#E0F2FE" opacity="0.7" />
                  <path d="M265 205 Q300 180 335 205" stroke="#FF6B2C" strokeWidth="5" fill="none" strokeLinecap="round" />
                </g>

                {/* Basin/Bowl */}
                <g className="animate-scale-in delay-800" style={{transformOrigin: '470px 280px'}}>
                  <ellipse cx="470" cy="280" rx="75" ry="22" fill="#1A1A1A" />
                  <path d="M395 280 Q470 325 545 280" fill="#FFFFFF" stroke="#1A1A1A" strokeWidth="4" />
                  <ellipse cx="470" cy="280" rx="65" ry="18" fill="#F0F9FF" opacity="0.6" />
                </g>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 px-6 md:px-12 bg-[#1A1A1A] text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className={`text-5xl md:text-6xl font-extrabold mb-5 ${isVisible.testimonials ? 'animate-in' : 'opacity-0'}`}>
              What Our <span className="text-[#FF6B2C]">Customers Say</span>
            </h2>
            <p className={`text-gray-300 text-lg md:text-xl ${isVisible.testimonials ? 'animate-in delay-100' : 'opacity-0'}`}>
              Don't just take our word for it - hear from our satisfied customers
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {[
              {
                name: 'Rajesh Kumar',
                location: 'Hyderabad',
                initial: 'R',
                rating: 5,
                review: 'PCS Care improves the Indoor Air Quality by making the panels/rollers allergen and dust free. Very professional and customer-focused service!'
              },
              {
                name: 'Priya Sharma',
                location: 'Bangalore',
                initial: 'P',
                rating: 5,
                review: 'Five years of stains removed in just one session! The team knew exactly how to handle our delicate marble surfaces. Highly recommended!'
              },
              {
                name: 'Amit Patel',
                location: 'Mumbai',
                initial: 'A',
                rating: 5,
                review: 'PCS Care. Work wise, so professional and more keen on customer satisfaction. They have been our trusted partner for years.'
              },
              {
                name: 'Sneha Reddy',
                location: 'Hyderabad',
                initial: 'S',
                rating: 5,
                review: 'Best carpet cleaning service in Hyderabad! The team is experienced and uses top-quality equipment. My carpets look brand new.'
              },
              {
                name: 'Karthik Venkat',
                location: 'Chennai',
                initial: 'K',
                rating: 5,
                review: 'Their pest control service is outstanding. Safe, effective, and professional. No more pest problems in our office!'
              },
              {
                name: 'Deepa Menon',
                location: 'Pune',
                initial: 'D',
                rating: 5,
                review: 'Excellent marble polishing service! 19+ years of experience really shows in their work. Very satisfied with the results.'
              }
            ].map((testimonial, index) => (
              <div
                key={index}
                className={`testimonial-card rounded-3xl p-9 border-2 border-[#FF6B2C] ${isVisible.testimonials ? 'animate-in' : 'opacity-0'}`}
                style={{animationDelay: `${(index + 2) * 100}ms`}}
              >
                <div className="flex mb-5">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#FF6B2C] text-[#FF6B2C]" />
                  ))}
                </div>
                <p className="text-[#1A1A1A] italic mb-7 leading-relaxed text-[15px]">"{testimonial.review}"</p>
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 bg-[#FFF4E6] rounded-full flex items-center justify-center text-[#FF6B2C] font-extrabold text-2xl border-2 border-[#FF6B2C]">
                    {testimonial.initial}
                  </div>
                  <div>
                    <h4 className="font-bold text-[#1A1A1A] text-lg">{testimonial.name}</h4>
                    <p className="text-sm text-[#6B7280]">{testimonial.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className={`text-5xl md:text-6xl font-extrabold mb-5 ${isVisible.contact ? 'animate-in' : 'opacity-0'}`}>
              Get In <span className="text-[#FF6B2C]">Touch</span>
            </h2>
            <p className={`text-[#6B7280] text-lg md:text-xl ${isVisible.contact ? 'animate-in delay-100' : 'opacity-0'}`}>
              We're here to answer your questions and provide you with the best service
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-7 mb-20">
            {[
              {
                icon: <Phone className="w-9 h-9" strokeWidth={2} />,
                title: 'Call Us',
                info: '+91 93926 12314',
                link: 'tel:+919392612314'
              },
              {
                icon: <Mail className="w-9 h-9" strokeWidth={2} />,
                title: 'Email Us',
                info: 'sales@pcscare.in',
                link: 'mailto:sales@pcscare.in'
              },
              {
                icon: <MapPin className="w-9 h-9" strokeWidth={2} />,
                title: 'Location',
                info: 'Hyderabad, India',
                link: null
              },
              {
                icon: <Clock className="w-9 h-9" strokeWidth={2} />,
                title: 'Working Hours',
                info: 'Mon-Sat: 8AM-8PM',
                link: null
              }
            ].map((contact, index) => (
              <div
                key={index}
                className={`contact-card bg-white rounded-3xl p-9 text-center ${isVisible.contact ? 'animate-in' : 'opacity-0'}`}
                style={{animationDelay: `${(index + 2) * 100}ms`}}
              >
                <div className="contact-icon w-20 h-20 bg-[#FFF4E6] rounded-full flex items-center justify-center text-[#FF6B2C] mx-auto mb-5">
                  {contact.icon}
                </div>
                <h3 className="text-2xl font-extrabold text-[#1A1A1A] mb-3">{contact.title}</h3>
                {contact.link ? (
                  <a href={contact.link} className="text-[#FF6B2C] font-bold text-lg hover:text-[#FF8850] transition-colors">
                    {contact.info}
                  </a>
                ) : (
                  <p className="text-[#6B7280] font-medium text-lg">{contact.info}</p>
                )}
              </div>
            ))}
          </div>

          {/* Quote Form */}
          <div className={`max-w-5xl mx-auto ${isVisible.contact ? 'animate-in delay-600' : 'opacity-0'}`}>
            <div className="bg-white rounded-[2rem] p-10 md:p-14 border-[3px] border-[#FF6B2C] shadow-2xl">
              <h3 className="text-4xl md:text-5xl font-extrabold text-center mb-4">
                Request a <span className="text-[#FF6B2C]">Free Quote</span>
              </h3>
              <p className="text-center text-[#6B7280] text-lg mb-10">
                Fill out the form below and we'll get back to you within 24 hours
              </p>
              
              <form className="space-y-7">
                <div className="grid md:grid-cols-2 gap-7">
                  <div>
                    <label className="block text-sm font-bold text-[#1A1A1A] mb-3">Full Name *</label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      className="form-input w-full px-5 py-4 border-2 border-gray-200 rounded-xl text-base"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-[#1A1A1A] mb-3">Phone Number *</label>
                    <input
                      type="tel"
                      placeholder="+91 93926 12314"
                      className="form-input w-full px-5 py-4 border-2 border-gray-200 rounded-xl text-base"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-[#1A1A1A] mb-3">Email Address *</label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    className="form-input w-full px-5 py-4 border-2 border-gray-200 rounded-xl text-base"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-[#1A1A1A] mb-3">Service Required *</label>
                  <select className="form-input w-full px-5 py-4 border-2 border-gray-200 rounded-xl text-base bg-white">
                    <option>Select a service</option>
                    <option>Sofa Cleaning</option>
                    <option>Carpet Cleaning</option>
                    <option>Marble Polishing</option>
                    <option>Pest Control</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-[#1A1A1A] mb-3">Additional Details</label>
                  <textarea
                    rows="5"
                    placeholder="Tell us more about your cleaning needs..."
                    className="form-input w-full px-5 py-4 border-2 border-gray-200 rounded-xl resize-none text-base"
                  ></textarea>
                </div>
                
                <button type="submit" className="gradient-button w-full text-white py-5 rounded-xl font-extrabold text-lg shadow-2xl">
                  Submit Enquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer - EXACT AS VIDEO */}
      <footer className="bg-[#1A1A1A] text-white py-16 border-t-[5px] border-[#FF6B2C]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            {/* Left Column */}
            <div>
              <div className="flex items-center space-x-3 mb-5">
                <svg width="45" height="45" viewBox="0 0 40 40" fill="none">
                  <path d="M20 5L15 10L20 15L25 10L20 5Z" fill="#FF6B2C"/>
                  <path d="M10 15L5 20L10 25L15 20L10 15Z" fill="#FF6B2C"/>
                  <path d="M30 15L25 20L30 25L35 20L30 15Z" fill="#FF6B2C"/>
                  <path d="M20 25L15 30L20 35L25 30L20 25Z" fill="#FF6B2C"/>
                </svg>
                <div>
                  <h3 className="text-2xl font-extrabold">PCS Care</h3>
                  <p className="text-[#FF6B2C] text-xs font-bold">Since 2005</p>
                </div>
              </div>
              <p className="text-gray-400 text-[15px] leading-relaxed">
                Your trusted partner in professional cleaning and maintenance services for over 19 years.
              </p>
            </div>

            {/* Middle Column - Quick Links */}
            <div>
              <h4 className="text-2xl font-extrabold mb-6">Quick Links</h4>
              <ul className="space-y-3">
                <li><a href="#services" className="text-[#FF6B2C] hover:text-[#FF8850] text-[15px] font-semibold transition-colors underline">Services</a></li>
                <li><a href="#about" className="text-[#FF6B2C] hover:text-[#FF8850] text-[15px] font-semibold transition-colors underline">About Us</a></li>
                <li><a href="#testimonials" className="text-[#FF6B2C] hover:text-[#FF8850] text-[15px] font-semibold transition-colors underline">Testimonials</a></li>
                <li><a href="#contact" className="text-[#FF6B2C] hover:text-[#FF8850] text-[15px] font-semibold transition-colors underline">Contact</a></li>
              </ul>
            </div>

            {/* Right Column - Contact */}
            <div>
              <h4 className="text-2xl font-extrabold mb-6">Contact Us</h4>
              <ul className="space-y-4 text-[15px]">
                <li className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-[#FF6B2C] flex-shrink-0" strokeWidth={2} />
                  <a href="tel:+919392612314" className="text-[#FF6B2C] hover:text-[#FF8850] font-bold transition-colors underline">+91 93926 12314</a>
                </li>
                <li className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-[#FF6B2C] flex-shrink-0" strokeWidth={2} />
                  <a href="mailto:sales@pcscare.in" className="text-[#FF6B2C] hover:text-[#FF8850] font-bold transition-colors underline">sales@pcscare.in</a>
                </li>
                <li className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-[#FF6B2C] flex-shrink-0" strokeWidth={2} />
                  <span className="text-white font-medium">Hyderabad, India</span>
                </li>
              </ul>
              <p className="text-gray-400 text-[15px] mt-5 leading-relaxed">
                <span className="font-bold text-white">Serving:</span> Hyderabad, Bangalore, Mumbai, Pune, Chennai
              </p>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            <p className="font-medium">© 2024 PCS Care. All rights reserved. | Established 2005 | Professional Cleaning & Maintenance Services</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
