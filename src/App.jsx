import React, { useEffect, useState } from 'react';
import FlipClockCountdown from '@leenguyen/react-flip-clock-countdown';
import '@leenguyen/react-flip-clock-countdown/dist/index.css';
import './index.css';

function App() {
  const heroImages = [
    "/hero_bg 1.png",
    "/hero_bg 2.png",
    "/hero_bg 3.png",
    "/hero_bg 4.png"
  ];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [activePhoto, setActivePhoto] = useState(null);
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);
  const [rsvpData, setRsvpData] = useState({
    fullName: "",
    joining: "attend",
    guests: "1 (Just Me)",
    dietary: "",
    wishes: ""
  });
  const [rsvpOpened, setRsvpOpened] = useState(false);

  const polaroids = [
    {
      src: "/hero_bg 1.png",
      caption: "First day on campus",
      rotation: "-rotate-3 md:-rotate-[4deg]",
      date: "June 2026"
    },
    {
      src: "/hero_bg 2.png",
      caption: "Late library nights",
      rotation: "rotate-2 md:rotate-[3deg] translate-y-3 md:translate-y-6",
      date: "June 2026"
    },
    {
      src: "/hero_bg 3.png",
      caption: "The defense presentation",
      rotation: "-rotate-1 md:-rotate-[2deg]",
      date: "June 2026"
    },
    {
      src: "/hero_bg 4.png",
      caption: "Class of 2026!",
      rotation: "rotate-3 md:rotate-[4deg] translate-y-3 md:translate-y-6",
      date: "June 2026"
    }
  ];

  // Countdown handled perfectly by realistic mechanical FlipClockCountdown library

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Soft reveal animation on scroll
    const observerOptions = {
        threshold: 0.1
    };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('opacity-100', 'translate-y-0');
                entry.target.classList.remove('opacity-0', 'translate-y-8');
            }
        });
    }, observerOptions);

    document.querySelectorAll('section, .rsvp-card').forEach(el => {
        el.classList.add('transition-all', 'duration-1000', 'opacity-0', 'translate-y-8');
        observer.observe(el);
    });
  }, []);

  return (
    <>
      <main className="max-w-container-max mx-auto overflow-hidden">
        {/* 1. Hero Section */}
        <section className="relative w-full h-screen overflow-hidden flex flex-col justify-between pt-6 pb-4 md:pt-8 md:pb-6">
          <div className="absolute inset-0 w-full h-full z-0 bg-black">
            {heroImages.map((src, index) => (
              <img 
                key={index}
                alt={`Graduation Portrait ${index + 1}`} 
                className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-[2000ms] ease-in-out ${index === currentImageIndex ? 'opacity-100' : 'opacity-0'}`} 
                src={src}
              />
            ))}
            {/* Very light overall overlay just to ensure base contrast */}
            <div className="absolute inset-0 bg-black/20 z-10 pointer-events-none"></div>
            {/* Top gradient - only covers top portion */}
            <div className="absolute top-0 left-0 right-0 h-48 bg-gradient-to-b from-black/90 to-transparent z-10 pointer-events-none"></div>
            {/* Bottom gradient - only covers bottom portion, fades to solid black to blend with next section */}
            <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-black via-black/80 to-transparent z-10 pointer-events-none"></div>
          </div>
          
          {/* Top Text */}
          <div className="relative z-10 text-center px-margin-mobile mt-0">
            <p className="font-cinzel text-[6px] md:text-[7px] text-white/80 uppercase tracking-[0.4em] mb-3">The Honor of Your Presence</p>
            <div className="flex items-center justify-center gap-4">
               <div className="h-[1px] w-8 md:w-16 bg-gold/50"></div>
               <p className="font-cinzel text-gold tracking-[0.3em] uppercase text-xs md:text-sm font-semibold">Class of 2026</p>
               <div className="h-[1px] w-8 md:w-16 bg-gold/50"></div>
            </div>
          </div>

          {/* Bottom Text */}
          <div className="relative z-10 text-center px-margin-mobile -mb-2">
            <h1 className="font-cinzel text-white/90 mb-1 leading-tight drop-shadow-2xl text-[10px] md:text-xs uppercase tracking-[0.3em]">
                You are invited to celebrate
            </h1>
            <span className="block font-script text-gold mt-1 text-6xl md:text-8xl drop-shadow-lg leading-tight md:leading-tight">Luna Ali</span>
            <div className="w-16 h-[1px] bg-gold mx-auto mt-3 mb-3 opacity-50"></div>
            <div className="flex flex-col items-center mt-6 opacity-70">
              <span className="material-symbols-outlined text-gold text-3xl animate-[swipe_2s_ease-in-out_infinite]">swipe_up</span>
            </div>
          </div>
        </section>

        {/* 2. Countdown Timer */}
        <section className="px-margin-mobile py-12 md:py-16 bg-black text-white relative z-20 -mt-1">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-cinzel text-xs md:text-sm uppercase tracking-widest text-gold mb-8 md:mb-10">Counting Down to the Big Day</h2>
            <div className="flex justify-center w-full md:scale-[1.4] lg:scale-[1.6] transform origin-top pb-4 md:pb-12 lg:pb-16 mt-2">
              <FlipClockCountdown 
                to={new Date("2026-06-22T18:00:00").getTime()} 
                className="font-cinzel"
                labels={['DAYS', 'HOURS', 'MINS', 'SECS']} 
                labelStyle={{ fontSize: 9, fontWeight: 500, letterSpacing: '0.15em', textTransform: 'uppercase', fontFamily: '"Cinzel", serif', color: 'rgba(255,255,255,0.6)', paddingTop: '12px' }} 
                digitBlockStyle={{ width: 30, height: 45, fontSize: 24, backgroundColor: '#111', color: '#D4AF37', borderRadius: 4, border: '1px solid rgba(255,255,255,0.05)', boxShadow: '0 4px 10px rgba(0,0,0,0.8)' }} 
                dividerStyle={{ color: '#000', height: 2 }} 
                separatorStyle={{ color: '#D4AF37', size: '4px' }} 
                duration={0.6} 
              />
            </div>
          </div>
        </section>

        {/* 3. Calendar & Date Details */}
        <section className="px-margin-mobile py-24 bg-black relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg h-96 bg-gold/5 blur-[120px] rounded-full pointer-events-none"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center max-w-5xl mx-auto relative z-10">
            <div className="space-y-8 text-center md:text-left">
              <h2 className="font-cinzel text-3xl md:text-5xl text-white drop-shadow-lg">Save the Date</h2>
              <div className="w-16 h-[1px] bg-gold mx-auto md:mx-0 opacity-50"></div>
              <p className="font-body-lg text-white/70 leading-relaxed font-light">
                  Join us for an unforgettable evening as we celebrate this significant milestone in Luna's journey. Your presence would mean the world to us.
              </p>
            </div>

            <div className="flex flex-col gap-6 w-full">
              <div className="bg-[#0a0a0a] w-full p-6 md:p-10 rounded-3xl shadow-2xl border border-gold/20 relative group hover:border-gold/40 transition-all duration-500">
              <div className="absolute -inset-0.5 bg-gradient-to-br from-gold/30 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur pointer-events-none"></div>
              <div className="relative bg-[#0a0a0a] p-2 rounded-2xl">
                <div className="flex justify-between items-center mb-8 px-2">
                  <h3 className="font-cinzel text-xl md:text-2xl text-gold tracking-widest uppercase">June 2026</h3>
                  <div className="flex gap-4">
                    <span className="material-symbols-outlined text-white/30 hover:text-white cursor-pointer transition-colors text-lg">arrow_back_ios</span>
                    <span className="material-symbols-outlined text-white/30 hover:text-white cursor-pointer transition-colors text-lg">arrow_forward_ios</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-7 gap-y-4 gap-x-2 text-center text-[10px] md:text-xs font-cinzel text-white/50 tracking-widest mb-6 border-b border-white/10 pb-4">
                  <span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span>
                </div>
                
                <div className="grid grid-cols-7 gap-y-4 md:gap-y-6 gap-x-2 text-center font-body-md text-white/80 items-center justify-items-center">
                  <div className="opacity-20 w-8 h-8 flex items-center justify-center">31</div>
                  {[...Array(20)].map((_, i) => (
                    <div key={i} className="hover:text-gold cursor-pointer transition-colors w-8 h-8 flex items-center justify-center">{i + 1}</div>
                  ))}
                  <div className="hover:text-gold cursor-pointer transition-colors w-8 h-8 flex items-center justify-center">21</div>
                  
                  {/* Active Highlighted Day */}
                  <div className="relative flex justify-center items-center w-8 h-8 md:w-10 md:h-10 group cursor-pointer" title="Graduation Day">
                    <div className="absolute inset-0 bg-gold rounded-full shadow-[0_0_15px_#D4AF37] animate-[pulse_3s_ease-in-out_infinite] opacity-40"></div>
                    <div className="w-8 h-8 md:w-10 md:h-10 flex justify-center items-center bg-gold text-black rounded-full relative z-10 shadow-lg">
                      <span className="material-symbols-outlined text-[18px] md:text-[22px]">school</span>
                    </div>
                  </div>
                  
                  {[23, 24, 25, 26, 27, 28, 29, 30].map(day => (
                    <div key={day} className="hover:text-gold cursor-pointer transition-colors w-8 h-8 flex items-center justify-center">{day}</div>
                  ))}
                </div>
              </div>
              </div>
              
              <a 
                href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=Luna+Ali+Graduation&dates=20260622T150000Z/20260622T210000Z&details=Join+us+for+an+unforgettable+evening+as+we+celebrate+this+significant+milestone+in+Luna's+journey."
                target="_blank"
                rel="noopener noreferrer"
                className="flex justify-center items-center gap-4 text-gold bg-transparent border border-gold/50 hover:border-gold hover:bg-gold/10 transition-all duration-300 px-8 py-4 rounded-full w-full cursor-pointer group"
              >
                <span className="material-symbols-outlined text-xl group-hover:scale-110 transition-transform">edit_calendar</span>
                <span className="font-cinzel tracking-widest text-xs md:text-sm uppercase font-bold">Add to Calendar</span>
              </a>
            </div>
          </div>
        </section>

        {/* 4. Timeline / Schedule */}
        <section className="px-margin-mobile py-20 bg-surface">
          <div className="max-w-xl mx-auto">
            <h2 className="font-headline-md text-3xl md:text-5xl text-center mb-16 underline decoration-gold underline-offset-8">Event Schedule</h2>
            <div className="relative timeline-line ml-4 md:ml-0">
              <div className="relative pl-10 pb-12">
                <div className="absolute left-[0.25rem] top-1 w-4 h-4 bg-primary rounded-full border-4 border-surface shadow-[0_0_0_2px_#D4AF37]"></div>
                <span className="font-label-sm text-gold uppercase tracking-tighter">06:00 PM</span>
                <h4 className="font-headline-md text-lg mt-1">Arrival & Welcome Drinks</h4>
                <p className="text-on-surface-variant text-sm mt-1">Guests arrive at the Grand Lobby for light refreshments.</p>
              </div>
              <div className="relative pl-10 pb-12">
                <div className="absolute left-[0.25rem] top-1 w-4 h-4 bg-primary rounded-full border-4 border-surface shadow-[0_0_0_2px_#D4AF37]"></div>
                <span className="font-label-sm text-gold uppercase tracking-tighter">06:30 PM</span>
                <h4 className="font-headline-md text-lg mt-1">Commencement Ceremony</h4>
                <p className="text-on-surface-variant text-sm mt-1">Honoring the graduate with speeches and awards.</p>
              </div>
              <div className="relative pl-10 pb-12">
                <div className="absolute left-[0.25rem] top-1 w-4 h-4 bg-primary rounded-full border-4 border-surface shadow-[0_0_0_2px_#D4AF37]"></div>
                <span className="font-label-sm text-gold uppercase tracking-tighter">07:30 PM</span>
                <h4 className="font-headline-md text-lg mt-1">Grand Banquet Dinner</h4>
                <p className="text-on-surface-variant text-sm mt-1">A curated three-course meal served in the Ballroom.</p>
              </div>
              <div className="relative pl-10">
                <div className="absolute left-[0.25rem] top-1 w-4 h-4 bg-primary rounded-full border-4 border-surface shadow-[0_0_0_2px_#D4AF37]"></div>
                <span className="font-label-sm text-gold uppercase tracking-tighter">09:00 PM</span>
                <h4 className="font-headline-md text-lg mt-1">Celebration & Dancing</h4>
                <p className="text-on-surface-variant text-sm mt-1">Music, photos, and making memories together.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Gallery Section */}
        <section className="px-margin-mobile py-24 bg-black relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(rgba(212,175,55,0.05)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none"></div>
          <div className="max-w-6xl mx-auto relative z-10">
            <h2 className="font-cinzel text-center mb-16 text-3xl md:text-5xl text-white tracking-widest uppercase drop-shadow-md">
              A Journey in Frames
            </h2>
            
            {/* Overlapping Polaroid Collage */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 pb-12">
              {polaroids.map((photo, index) => (
                <div 
                  key={index}
                  onClick={() => setActivePhoto(photo)}
                  className={`bg-[#0d0d0d] p-3 md:p-4 pb-6 md:pb-8 rounded-sm shadow-[0_15px_30px_rgba(0,0,0,0.8)] border border-white/5 hover:border-gold/30 transition-all duration-500 ease-out cursor-pointer hover:scale-105 hover:-translate-y-4 hover:z-30 hover:shadow-[0_20px_40px_rgba(212,175,55,0.25)] ${photo.rotation}`}
                >
                  {/* Outer Photo border */}
                  <div className="aspect-[4/5] overflow-hidden rounded-sm border border-white/5 relative group mb-4">
                    <img 
                      alt={photo.caption} 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
                      src={photo.src}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-between p-3">
                      <span className="font-cinzel text-[10px] text-gold tracking-widest">{photo.date}</span>
                      <span className="material-symbols-outlined text-gold text-lg">zoom_in</span>
                    </div>
                  </div>
                  {/* Handwritten script caption */}
                  <p className="font-script text-center text-gold text-2xl md:text-3xl tracking-wide opacity-90 mt-2 transform -rotate-1 select-none">
                    {photo.caption}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Lightbox Modal */}
          {activePhoto && (
            <div 
              className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 backdrop-blur-md transition-all duration-300"
              onClick={() => setActivePhoto(null)}
            >
              <button className="absolute top-6 right-6 text-white/70 hover:text-white hover:scale-110 transition-all cursor-pointer">
                <span className="material-symbols-outlined text-4xl">close</span>
              </button>
              <div 
                className="bg-[#0d0d0d] p-4 md:p-6 pb-8 md:pb-12 rounded-sm border border-gold/30 max-w-lg w-full shadow-[0_0_50px_rgba(212,175,55,0.15)] animate-[zoomIn_0.3s_ease-out]"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="aspect-[4/5] overflow-hidden rounded-sm border border-white/5 mb-6">
                  <img alt={activePhoto.caption} className="w-full h-full object-cover" src={activePhoto.src} />
                </div>
                <div className="flex justify-between items-center px-2">
                  <p className="font-script text-gold text-3xl md:text-4xl tracking-wide">{activePhoto.caption}</p>
                  <span className="font-cinzel text-xs text-white/50 tracking-widest">{activePhoto.date}</span>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* 6. RSVP Form Section */}
        <section className="px-margin-mobile py-24 bg-black relative overflow-hidden" id="rsvp">
          <div className="absolute inset-0 bg-[radial-gradient(rgba(212,175,55,0.05)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none"></div>
          
          <div className="max-w-xl mx-auto relative z-10">
            {!rsvpOpened ? (
              /* LUXURY CLOSED ENVELOPE STATE */
              <div 
                onClick={() => setRsvpOpened(true)}
                className="envelope bg-[#0a0a0a] border border-gold/20 rounded-3xl p-8 md:p-16 text-center shadow-[0_30px_70px_rgba(0,0,0,0.85)] relative overflow-hidden cursor-pointer group hover:border-gold/40 transition-all duration-500 py-16 md:py-24"
              >
                {/* Envelope fold overlays */}
                <div className="absolute top-0 left-0 right-0 h-[6px] bg-gradient-to-r from-gold/30 via-gold to-gold/30"></div>
                <div className="absolute -top-24 -left-24 w-48 h-48 bg-gold/5 rounded-full blur-[80px] pointer-events-none"></div>
                
                <div className="space-y-8 relative z-10">
                  <span className="font-cinzel text-[8px] md:text-[9px] text-white/40 tracking-[0.3em] uppercase block">
                    Luna Ali • Class of 2026
                  </span>
                  
                  {/* Wax Seal */}
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-gold via-[#e3c158] to-[#b89527] mx-auto flex items-center justify-center shadow-[0_10px_30px_rgba(212,175,55,0.3)] relative group-hover:scale-110 transition-transform duration-500 border border-white/20">
                    {/* Embossed inner circle */}
                    <div className="w-[86%] h-[86%] rounded-full border-2 border-gold-dark/40 flex items-center justify-center bg-gradient-to-br from-[#e3c158] to-[#b89527]">
                      <span className="material-symbols-outlined text-black/70 text-4xl select-none font-semibold animate-pulse">school</span>
                    </div>
                    {/* Soft pulse ring */}
                    <div className="absolute -inset-3 bg-gold/10 rounded-full animate-ping pointer-events-none"></div>
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="font-cinzel text-xl md:text-2xl text-white tracking-widest uppercase">Personal Invitation</h3>
                    <p className="font-script text-gold text-2xl md:text-3xl tracking-wide">Kindly open to RSVP</p>
                  </div>
                  
                  <div className="inline-flex items-center gap-2 text-white/40 group-hover:text-gold transition-colors duration-300 font-cinzel text-[9px] uppercase tracking-widest">
                    <span>Break Wax Seal</span>
                    <span className="material-symbols-outlined text-sm animate-bounce">arrow_downward</span>
                  </div>
                </div>
              </div>
            ) : (
              /* LUXURY OPENED LETTER STATE */
              <div className="rsvp-card bg-[#0a0a0a]/95 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-gold/25 shadow-[0_30px_70px_rgba(0,0,0,0.85)] relative overflow-hidden transition-all duration-500 animate-[fadeIn_0.5s_ease-out]">
                
                {/* Letter Header Banner */}
                <div className="flex justify-between items-center mb-8 pb-4 border-b border-white/10">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center">
                      <span className="material-symbols-outlined text-gold text-sm">school</span>
                    </div>
                    <span className="font-cinzel text-[9px] text-white/50 tracking-widest uppercase font-bold">Luna's Celebration</span>
                  </div>
                  <button 
                    onClick={() => setRsvpOpened(false)}
                    className="font-cinzel text-[9px] text-gold hover:text-white uppercase tracking-widest cursor-pointer transition-colors duration-300 flex items-center gap-1 bg-transparent border-none outline-none"
                  >
                    <span className="material-symbols-outlined text-sm">close</span>
                    <span>Close Letter</span>
                  </button>
                </div>

                {!rsvpSubmitted ? (
                  <>
                    <header className="mb-8 text-left">
                      <h2 className="font-cinzel text-2xl text-white tracking-widest uppercase mb-1">Kindly Respond</h2>
                      <p className="font-body-md text-white/40 text-sm">Please RSVP by June 10th to confirm your seat.</p>
                    </header>

                    <form 
                      className="space-y-6" 
                      onSubmit={(e) => { 
                        e.preventDefault(); 
                        setRsvpSubmitted(true); 
                      }}
                    >
                      {/* Full Name */}
                      <div className="space-y-1 relative group text-left">
                        <label className="font-cinzel text-[9px] font-bold text-white/45 uppercase tracking-widest block transition-colors group-focus-within:text-gold" htmlFor="fullname">Full Name</label>
                        <input 
                          className="w-full bg-transparent text-white border-0 border-b border-white/20 focus:border-gold focus:ring-0 transition-all duration-300 py-2.5 px-0 font-body-md outline-none" 
                          id="fullname" 
                          placeholder="Enter your full name" 
                          required 
                          type="text"
                          value={rsvpData.fullName}
                          onChange={(e) => setRsvpData({ ...rsvpData, fullName: e.target.value })}
                        />
                      </div>

                      {/* Will you attend */}
                      <div className="space-y-2 text-left">
                        <label className="font-cinzel text-[9px] font-bold text-white/45 uppercase tracking-widest block">Will you join us?</label>
                        <div className="flex gap-4">
                          <button
                            type="button"
                            onClick={() => setRsvpData({ ...rsvpData, joining: "attend" })}
                            className={`flex-1 py-3.5 px-4 rounded-xl border transition-all duration-300 text-center font-cinzel text-[10px] uppercase tracking-widest font-bold cursor-pointer ${
                              rsvpData.joining === "attend"
                                ? "border-gold bg-gold/10 text-gold shadow-[0_4px_20px_rgba(212,175,55,0.15)]"
                                : "border-white/10 bg-[#121212] text-white/40 hover:border-white/20 hover:text-white/70"
                            }`}
                          >
                            Happily Attend
                          </button>
                          <button
                            type="button"
                            onClick={() => setRsvpData({ ...rsvpData, joining: "decline" })}
                            className={`flex-1 py-3.5 px-4 rounded-xl border transition-all duration-300 text-center font-cinzel text-[10px] uppercase tracking-widest font-bold cursor-pointer ${
                              rsvpData.joining === "decline"
                                ? "border-red-500/50 bg-red-500/10 text-red-400 shadow-[0_4px_20px_rgba(239,68,68,0.1)]"
                                : "border-white/10 bg-[#121212] text-white/40 hover:border-white/20 hover:text-white/70"
                            }`}
                          >
                            Regretfully Decline
                          </button>
                        </div>
                      </div>

                      {/* Attendance options vs Wishes options */}
                      {rsvpData.joining === "attend" ? (
                        <div className="space-y-5 animate-[fadeIn_0.3s_ease-out] text-left">
                          <div className="space-y-1">
                            <label className="font-cinzel text-[9px] font-bold text-white/45 uppercase tracking-widest block" htmlFor="guests">Number of Guests</label>
                            <select 
                              className="w-full bg-[#0a0a0a] text-white border-0 border-b border-white/20 focus:border-gold focus:ring-0 transition-all py-2.5 px-0 font-body-md cursor-pointer outline-none" 
                              id="guests"
                              value={rsvpData.guests}
                              onChange={(e) => setRsvpData({ ...rsvpData, guests: e.target.value })}
                            >
                              <option className="bg-[#0a0a0a]">1 (Just Me)</option>
                              <option className="bg-[#0a0a0a]">2 (Plus One)</option>
                              <option className="bg-[#0a0a0a]">3</option>
                              <option className="bg-[#0a0a0a]">4</option>
                            </select>
                          </div>
                          <div className="space-y-1">
                            <label className="font-cinzel text-[9px] font-bold text-white/45 uppercase tracking-widest block" htmlFor="dietary">Dietary Requirements</label>
                            <textarea 
                              className="w-full bg-transparent text-white border-0 border-b border-white/20 focus:border-gold focus:ring-0 transition-all py-2 px-0 font-body-md resize-none outline-none" 
                              id="dietary" 
                              placeholder="Allergies, vegetarian, etc. (Optional)" 
                              rows={2}
                              value={rsvpData.dietary}
                              onChange={(e) => setRsvpData({ ...rsvpData, dietary: e.target.value })}
                            />
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-1 animate-[fadeIn_0.3s_ease-out] text-left">
                          <label className="font-cinzel text-[9px] font-bold text-white/45 uppercase tracking-widest block" htmlFor="wishes">Warm Wishes for Luna</label>
                          <textarea 
                            className="w-full bg-transparent text-gold border-b border-dashed border-gold/30 focus:border-gold focus:ring-0 transition-all py-2 px-0 font-script text-2xl resize-none outline-none" 
                            id="wishes" 
                            placeholder="Write a warm note of congratulations..." 
                            rows={3}
                            value={rsvpData.wishes}
                            onChange={(e) => setRsvpData({ ...rsvpData, wishes: e.target.value })}
                          />
                        </div>
                      )}

                      {/* Submit Button */}
                      <button 
                        className={`w-full py-5 rounded-xl font-cinzel text-xs md:text-sm uppercase tracking-widest font-bold cursor-pointer transition-all duration-300 transform active:scale-95 shadow-md ${
                          rsvpData.joining === "attend"
                            ? "bg-gold text-black hover:bg-white hover:text-black hover:shadow-[0_8px_25px_rgba(212,175,55,0.35)]"
                            : "bg-white/10 text-white hover:bg-white/20"
                        }`} 
                        type="submit"
                      >
                        {rsvpData.joining === "attend" ? "Confirm Attendance" : "Send Congratulations"}
                      </button>
                    </form>
                  </>
                ) : (
                  <div className="text-center space-y-6 animate-[zoomIn_0.4s_ease-out] py-4">
                    <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center mx-auto border border-gold/20">
                      <span className="material-symbols-outlined text-gold text-2xl animate-bounce">verified</span>
                    </div>
                    <div>
                      <h3 className="font-cinzel text-xl text-white tracking-widest uppercase mb-1">Response Registered</h3>
                      <p className="text-white/40 text-xs font-body-md">Thank you for sharing this special moment with us!</p>
                    </div>

                    {/* Event Boarding Pass Layout - LUXURY DARK BLACK CARD */}
                    <div className="bg-[#050505] border border-gold/30 rounded-xl p-5 relative shadow-[0_15px_40px_rgba(0,0,0,0.6)] overflow-hidden max-w-sm mx-auto my-4">
                      {/* Notch details */}
                      <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-[#0a0a0a] rounded-full border-r border-gold/30"></div>
                      <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-[#0a0a0a] rounded-full border-l border-gold/30"></div>
                      
                      {/* Card Header */}
                      <div className="border-b border-dashed border-gold/25 pb-4 mb-4 flex justify-between items-center">
                        <div className="text-left">
                          <span className="font-cinzel text-[8px] text-gold tracking-widest block uppercase font-bold">Event Admission</span>
                          <span className="font-cinzel text-sm text-white tracking-wider block font-bold">LUNA'S GRADUATION</span>
                        </div>
                        <span className="material-symbols-outlined text-gold text-2xl">school</span>
                      </div>
                      
                      {/* Card Info Grid */}
                      <div className="grid grid-cols-2 gap-3 text-left mb-4">
                        <div>
                          <span className="text-[7px] font-cinzel text-white/45 tracking-widest uppercase block">Guest Name</span>
                          <span className="text-[10px] font-cinzel text-white font-bold uppercase truncate block">{rsvpData.fullName || "Honored Guest"}</span>
                        </div>
                        <div>
                          <span className="text-[7px] font-cinzel text-white/45 tracking-widest uppercase block">Status</span>
                          <span className={`text-[10px] font-cinzel font-bold uppercase block ${rsvpData.joining === 'attend' ? 'text-gold' : 'text-red-500'}`}>
                            {rsvpData.joining === 'attend' ? `Attending (${rsvpData.guests.split(' ')[0]})` : 'Declined'}
                          </span>
                        </div>
                        <div>
                          <span className="text-[7px] font-cinzel text-white/45 tracking-widest uppercase block">Date & Time</span>
                          <span className="text-[9px] font-cinzel text-white font-bold block">JUNE 22, 2026 • 6:00 PM</span>
                        </div>
                        <div>
                          <span className="text-[7px] font-cinzel text-white/45 tracking-widest uppercase block">Location</span>
                          <span className="text-[9px] font-cinzel text-white font-bold block">THE GRAND BALLROOM</span>
                        </div>
                      </div>

                      {rsvpData.joining === 'attend' && (
                        <div className="bg-black/50 p-3 rounded-lg flex flex-col items-center gap-1.5 border border-gold/10">
                          <div className="w-16 h-16 bg-white p-1 rounded flex items-center justify-center relative">
                            <span className="material-symbols-outlined text-[#050505] text-3xl font-bold">qr_code_2</span>
                          </div>
                          <span className="text-[7px] font-cinzel text-gold tracking-wider uppercase font-bold">Pass #LUNA-{Math.floor(1000 + Math.random() * 9000)}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex gap-4 justify-center">
                      <button 
                        onClick={() => {
                          setRsvpSubmitted(false);
                          setRsvpData({ fullName: "", joining: "attend", guests: "1 (Just Me)", dietary: "", wishes: "" });
                        }}
                        className="py-2 px-6 border border-white/10 hover:border-gold hover:text-gold text-white/70 font-cinzel text-[9px] uppercase tracking-widest rounded-lg cursor-pointer transition-all duration-300"
                      >
                        Edit Response
                      </button>
                      <button 
                        onClick={() => {
                          setRsvpSubmitted(false);
                          setRsvpOpened(false);
                          setRsvpData({ fullName: "", joining: "attend", guests: "1 (Just Me)", dietary: "", wishes: "" });
                        }}
                        className="py-2 px-6 border border-gold/20 hover:border-gold bg-gold/5 text-gold font-cinzel text-[9px] uppercase tracking-widest rounded-lg cursor-pointer transition-all duration-300"
                      >
                        Close Envelope
                      </button>
                    </div>
                  </div>
                )}

              </div>
            )}
          </div>
        </section>

        {/* 7. Map / Location Directions */}
        <section className="px-margin-mobile py-24 bg-white relative overflow-hidden" id="location">
          <div className="absolute inset-0 bg-[radial-gradient(rgba(0,0,0,0.03)_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none"></div>
          
          <div className="max-w-5xl mx-auto relative z-10 text-center space-y-12">
            <div className="space-y-3">
              <h2 className="font-cinzel text-3xl md:text-5xl text-black uppercase tracking-wider">The Venue</h2>
              <p className="font-script text-gold text-2xl md:text-3xl tracking-wide">The Grand Ballroom</p>
              <div className="w-16 h-[1px] bg-gold mx-auto opacity-50"></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              
              {/* Venue Details Card (Left) */}
              <div className="lg:col-span-5 bg-white p-8 md:p-10 rounded-3xl border border-gold/30 flex flex-col justify-between text-left shadow-xl relative group hover:border-gold/60 transition-all duration-500 hover:shadow-2xl">
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center border border-gold/30">
                      <span className="material-symbols-outlined text-gold text-2xl">hotel_class</span>
                    </div>
                    <div>
                      <h4 className="font-cinzel text-xs text-gold tracking-widest uppercase font-bold">Five-Star Luxury</h4>
                      <h3 className="font-cinzel text-lg text-black font-bold tracking-wider">Sheraton Addis Hotel</h3>
                    </div>
                  </div>

                  <div className="h-[1px] bg-black/10 w-full"></div>

                  <div className="space-y-4">
                    <div className="flex gap-4 items-start">
                      <span className="material-symbols-outlined text-gold text-xl mt-1">pin_drop</span>
                      <div>
                        <span className="font-cinzel text-[8px] text-black/45 tracking-widest uppercase block">Address</span>
                        <p className="font-body-md text-black/80 text-sm leading-relaxed">Taitu Street, P.O. Box 6002,<br />Addis Ababa, Ethiopia</p>
                      </div>
                    </div>

                    <div className="flex gap-4 items-start">
                      <span className="material-symbols-outlined text-gold text-xl mt-1">schedule</span>
                      <div>
                        <span className="font-cinzel text-[8px] text-black/45 tracking-widest uppercase block">Date & Time</span>
                        <p className="font-body-md text-black/80 text-sm">June 22, 2026 at 6:00 PM</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <a 
                    href="https://maps.google.com/?q=Sheraton+Addis+Hotel+Addis+Ababa+Ethiopia"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex justify-center items-center gap-3 text-black bg-gold hover:bg-black hover:text-white font-cinzel text-xs md:text-sm uppercase tracking-widest font-bold px-8 py-5 rounded-xl w-full cursor-pointer transition-all duration-300 shadow-lg shadow-gold/15 hover:shadow-black/20"
                  >
                    <span className="material-symbols-outlined text-sm font-bold">directions</span>
                    Get Directions
                  </a>
                </div>
              </div>

              {/* Interactive Live Map (Right) */}
              <div className="lg:col-span-7 bg-white rounded-3xl border border-gold/30 p-2 overflow-hidden shadow-xl relative group hover:border-gold/60 transition-all duration-500 min-h-[350px] hover:shadow-2xl">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.505299447477!2d38.7618999!3d9.0175556!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85934376c669%3A0xa64b840eb351c312!2sSheraton%20Addis!5e0!3m2!1sen!2set!4v1716100000000!5m2!1sen!2set" 
                  className="w-full h-full min-h-[350px] rounded-2xl border-0 grayscale opacity-90 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Sheraton Addis Live Location"
                ></iframe>
              </div>

            </div>
          </div>
        </section>

        {/* 9. Gift List */}
        <section className="px-margin-mobile py-24 bg-gradient-to-b from-black to-[#050505] relative overflow-hidden" id="gifts">
          <div className="absolute inset-0 bg-[radial-gradient(rgba(212,175,55,0.015)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none"></div>
          
          <div className="max-w-5xl mx-auto text-center space-y-12 relative z-10">
            <div className="space-y-3">
              <span className="material-symbols-outlined text-gold text-4xl mb-2 animate-pulse">featured_seasonal_and_gifts</span>
              <h2 className="font-cinzel text-3xl md:text-5xl text-white uppercase tracking-wider">Registry & Gifts</h2>
              <p className="font-body-lg text-white/60 max-w-2xl mx-auto">
                Your presence at the celebration is the greatest gift of all. However, if you wish to honor the graduate with a gift, here is her curated wish list for the next big adventure.
              </p>
              <div className="w-16 h-[1px] bg-gold mx-auto opacity-50"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
              
              {/* Item 1: Instant Noodles */}
              <div className="bg-[#0a0a0a]/90 backdrop-blur-md p-8 rounded-3xl border border-gold/10 hover:border-gold/40 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between shadow-lg group">
                <div>
                  <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-white/5">
                    <span className="text-3xl">🍜</span>
                  </div>
                  <h4 className="font-cinzel text-xs text-gold tracking-widest uppercase font-bold mb-2">Graduate Survival Kit</h4>
                  <h3 className="font-cinzel text-lg text-white font-bold mb-3 tracking-wider">Instant Noodles</h3>
                  <p className="text-xs text-white/60 leading-relaxed font-body-md">Essential fuel for the upcoming "graduate survival era" and busy post-grad nights.</p>
                </div>
                <div className="mt-8">
                  <a href="#" className="inline-block text-[9px] font-cinzel text-gold tracking-widest uppercase font-bold border-b border-gold/40 hover:border-gold pb-1 transition-all">Claim Item</a>
                </div>
              </div>

              {/* Item 2: YSL Bag */}
              <div className="bg-[#0a0a0a]/90 backdrop-blur-md p-8 rounded-3xl border border-gold/10 hover:border-gold/40 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between shadow-lg group">
                <div>
                  <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-white/5">
                    <span className="text-3xl">👜</span>
                  </div>
                  <h4 className="font-cinzel text-xs text-gold tracking-widest uppercase font-bold mb-2">The Glow-Up</h4>
                  <h3 className="font-cinzel text-lg text-white font-bold mb-3 tracking-wider">YSL Shoulder Bag</h3>
                  <p className="text-xs text-white/60 leading-relaxed font-body-md">A sophisticated touch for the new chapter glow-up and professional entry.</p>
                </div>
                <div className="mt-8">
                  <a href="#" className="inline-block text-[9px] font-cinzel text-gold tracking-widest uppercase font-bold border-b border-gold/40 hover:border-gold pb-1 transition-all">Claim Item</a>
                </div>
              </div>

              {/* Item 3: Luxury Perfume */}
              <div className="bg-[#0a0a0a]/90 backdrop-blur-md p-8 rounded-3xl border border-gold/10 hover:border-gold/40 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between shadow-lg group">
                <div>
                  <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-white/5">
                    <span className="text-3xl">🌸</span>
                  </div>
                  <h4 className="font-cinzel text-xs text-gold tracking-widest uppercase font-bold mb-2">Signature Scent</h4>
                  <h3 className="font-cinzel text-lg text-white font-bold mb-3 tracking-wider">Luxury Perfume</h3>
                  <p className="text-xs text-white/60 leading-relaxed font-body-md">Elegant scent profile curated for her upcoming professional main-character moments.</p>
                </div>
                <div className="mt-8">
                  <a href="#" className="inline-block text-[9px] font-cinzel text-gold tracking-widest uppercase font-bold border-b border-gold/40 hover:border-gold pb-1 transition-all">Claim Item</a>
                </div>
              </div>

              {/* Item 4: Cash */}
              <div className="bg-[#0a0a0a]/90 backdrop-blur-md p-8 rounded-3xl border border-gold/10 hover:border-gold/40 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between shadow-lg group md:col-span-1 lg:col-span-1">
                <div>
                  <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-white/5">
                    <span className="text-3xl">💵</span>
                  </div>
                  <h4 className="font-cinzel text-xs text-gold tracking-widest uppercase font-bold mb-2">Adulthood Fund</h4>
                  <h3 className="font-cinzel text-lg text-white font-bold mb-3 tracking-wider">Graduation Cash</h3>
                  <p className="text-xs text-white/60 leading-relaxed font-body-md">Direct support for high-end post-grad expenses, because adulthood is expensive.</p>
                </div>
                <div className="mt-8">
                  <a href="#" className="inline-block text-[9px] font-cinzel text-gold tracking-widest uppercase font-bold border-b border-gold/40 hover:border-gold pb-1 transition-all">Contribute Fund</a>
                </div>
              </div>

              {/* Item 5: Sleep Mask */}
              <div className="bg-[#0a0a0a]/90 backdrop-blur-md p-8 rounded-3xl border border-gold/10 hover:border-gold/40 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between shadow-lg group md:col-span-2 lg:col-span-2">
                <div>
                  <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-white/5">
                    <span className="text-3xl">💤</span>
                  </div>
                  <h4 className="font-cinzel text-xs text-gold tracking-widest uppercase font-bold mb-2">Rest & Recovery</h4>
                  <h3 className="font-cinzel text-lg text-white font-bold mb-3 tracking-wider">Premium Sleep Mask</h3>
                  <p className="text-xs text-white/60 leading-relaxed font-body-md">So she can finally sleep, disconnect, and completely rest after all the stress of university life.</p>
                </div>
                <div className="mt-8">
                  <a href="#" className="inline-block text-[9px] font-cinzel text-gold tracking-widest uppercase font-bold border-b border-gold/40 hover:border-gold pb-1 transition-all">Claim Item</a>
                </div>
              </div>

            </div>
          </div>
        </section>

         {/* 10. Telegram Bot Integration */}
        <section className="px-margin-mobile py-24 bg-white relative overflow-hidden" id="updates">
          <div className="absolute inset-0 bg-[radial-gradient(rgba(0,0,0,0.03)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none"></div>
          
          <div className="max-w-4xl mx-auto bg-white p-10 md:p-16 rounded-3xl border border-gold/30 flex flex-col md:flex-row items-center gap-10 shadow-xl relative overflow-hidden group hover:border-gold/60 transition-all duration-500 hover:shadow-2xl">
            {/* Pulsing Glow Element */}
            <div className="absolute -top-24 -left-24 w-48 h-48 bg-[#0088cc]/5 rounded-full blur-3xl group-hover:bg-[#0088cc]/10 transition-all duration-700 pointer-events-none"></div>
            
            <div className="w-20 h-20 bg-[#0088cc]/10 rounded-2xl flex items-center justify-center shadow-md border border-[#0088cc]/20 flex-shrink-0 relative group-hover:scale-105 transition-transform duration-300">
              <svg className="w-10 h-10 text-[#0088cc]" fill="currentColor" viewBox="0 0 24 24"><path d="M11.944 0C5.352 0 0 5.352 0 11.944c0 6.592 5.352 11.944 11.944 11.944 6.592 0 11.944-5.352 11.944-11.944C23.888 5.352 18.536 0 11.944 0zm5.111 8.333l-1.63 7.68c-.12.54-.44.67-.89.42l-2.48-1.82-1.2 1.15c-.13.13-.24.24-.5.24l.18-2.54 4.63-4.19c.2-.18-.04-.28-.31-.11l-5.71 3.6-2.46-.77c-.54-.17-.55-.54.11-.8l9.61-3.71c.44-.16.83.11.66.85z"></path></svg>
            </div>
            
            <div className="flex-1 text-center md:text-left space-y-4">
              <h3 className="font-cinzel text-2xl md:text-3xl text-black font-bold uppercase tracking-wider">Live Updates via Telegram</h3>
              <p className="text-black/70 text-sm leading-relaxed font-body-md max-w-xl">
                Join our private event assistant bot to receive instant check-in confirmation, live high-resolution photo streams, parking instructions, and real-time alerts.
              </p>
              <div className="pt-2">
                <a 
                  className="inline-block bg-[#0088cc] hover:bg-black hover:text-white text-white px-10 py-5 rounded-xl font-cinzel text-xs md:text-sm uppercase tracking-widest font-bold transition-all duration-300 shadow-lg shadow-[#0088cc]/15 hover:shadow-black/20" 
                  href="#"
                >
                  Join the Event Bot
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Aesthetic Closure */}
        <section className="text-center py-28 bg-white relative overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-6 px-margin-mobile relative z-10">
            <span className="material-symbols-outlined text-gold text-3xl animate-[pulse_2s_infinite] select-none block">auto_awesome</span>
            <blockquote className="font-script text-black/90 text-3xl md:text-4xl leading-relaxed italic px-4 block">
              "The future belongs to those who believe in the beauty of their dreams."
            </blockquote>
            <div className="flex justify-center items-center gap-6 pt-4">
              <div className="w-16 h-[1px] bg-gradient-to-r from-transparent to-gold/30"></div>
              <div className="w-1.5 h-1.5 bg-gold rounded-full rotate-45"></div>
              <div className="w-16 h-[1px] bg-gradient-to-l from-transparent to-gold/30"></div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white py-20 border-t border-black/10 text-black relative z-20">
        <div className="flex flex-col md:flex-row justify-between items-center gap-10 px-margin-mobile md:px-gutter max-w-6xl mx-auto">
          <div className="flex flex-col items-center md:items-start gap-2 text-center md:text-left">
            <span className="font-cinzel text-lg md:text-xl uppercase tracking-widest text-gold font-bold">Luna's Graduation</span>
            <p className="font-body-md text-xs text-black/40 mt-1">© 2026 Celebration. All rights reserved.</p>
          </div>
          
          <nav className="flex flex-wrap justify-center gap-8 md:gap-12">
            <a className="font-cinzel text-[10px] uppercase tracking-widest text-black/60 hover:text-gold transition-all duration-300 pb-1 border-b border-transparent hover:border-gold/20" href="#">Contact Host</a>
            <a className="font-cinzel text-[10px] uppercase tracking-widest text-black/60 hover:text-gold transition-all duration-300 pb-1 border-b border-transparent hover:border-gold/20" href="#location">Event Location</a>
            <a className="font-cinzel text-[10px] uppercase tracking-widest text-black/60 hover:text-gold transition-all duration-300 pb-1 border-b border-transparent hover:border-gold/20" href="#">Privacy Policy</a>
          </nav>
        </div>
      </footer>
    </>
  );
}

export default App;
