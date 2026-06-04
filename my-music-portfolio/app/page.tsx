'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, PlayCircle, Disc3, User, Menu, Headphones, Send, X } from 'lucide-react';

export default function MusicProducerPortfolio() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSpotifyUrl, setActiveSpotifyUrl] = useState("https://open.spotify.com/embed/track/7gjb9Y4qJmVpeCwZILgPfD?utm_source=generator");

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['Spotify', 'Album', 'Contact'];

  const albums = [
    { 
      title: "Ini Semua Salah Ku", 
      year: "2026", 
      type: "Single",
      spotifyUrl: "https://open.spotify.com/embed/track/6OWVdnEfLHM6BERWLtLh4q?utm_source=generator&theme=0" 
    },
    { 
      title: "Gak Peka!", 
      year: "2026", 
      type: "Single",
      spotifyUrl: "https://open.spotify.com/embed/track/2Uf4yQWA0MKoxlgf2ucRGe?utm_source=generator" 
    },
    { 
      title: "Baper", 
      year: "2026", 
      type: "Single",
      spotifyUrl: "https://open.spotify.com/embed/track/7gjb9Y4qJmVpeCwZILgPfD?utm_source=generator" 
    }
  ];

  // FUNGSI BARU: Untuk mengatur animasi scroll agar smooth & tidak ngeblink
  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false); // Tutup menu HP kalau sedang terbuka

    if (targetId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const target = document.getElementById(targetId);
      if (target) {
        // Efek smooth scroll ke bagian target
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const handlePlayTrack = (url: string) => {
    setActiveSpotifyUrl(url);
    const playerSection = document.getElementById('spotify');
    if (playerSection) {
      playerSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-gray-200 font-sans selection:bg-red-900 selection:text-white">
      
      {/* HEADER & NAVBAR */}
      <header>
        <motion.nav 
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className={`fixed w-full z-50 transition-all duration-300 ${
            isScrolled ? 'bg-neutral-950/90 backdrop-blur-lg border-b border-neutral-800 py-4 shadow-lg shadow-black/20' : 'bg-transparent py-6'
          }`}
        >
          <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
            {/* Logo diganti ke Novadha */}
            <a 
              href="#" 
              onClick={(e) => handleSmoothScroll(e, 'top')}
              className="text-2xl font-bold tracking-tighter text-white z-50 relative"
            >
              Novadha<span className="text-red-600">.</span>
            </a>

            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`} 
                  onClick={(e) => handleSmoothScroll(e, item.toLowerCase())}
                  className="text-sm font-medium text-neutral-400 hover:text-white transition-colors duration-300"
                >
                  {item}
                </a>
              ))}
              
              <div className="relative flex items-center">
                <AnimatePresence>
                  {isSearchOpen && (
                    <motion.input
                      initial={{ width: 0, opacity: 0 }}
                      animate={{ width: 180, opacity: 1 }}
                      exit={{ width: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      type="text"
                      placeholder="Search tracks..."
                      aria-label="Search tracks"
                      className="absolute right-8 bg-neutral-800/80 backdrop-blur-sm text-sm text-white px-4 py-1.5 rounded-full outline-none focus:ring-1 focus:ring-red-600 border border-neutral-700"
                      autoFocus
                    />
                  )}
                </AnimatePresence>
                <button 
                  onClick={() => setIsSearchOpen(!isSearchOpen)}
                  aria-label="Toggle Search"
                  className="text-neutral-400 hover:text-white transition-colors"
                >
                  <Search className="w-5 h-5" />
                </button>
              </div>
            </div>

            <button 
              className="md:hidden z-50 relative text-neutral-400 hover:text-white"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle Mobile Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </motion.nav>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed inset-0 z-40 bg-neutral-950/95 backdrop-blur-xl flex flex-col items-center justify-center space-y-8 md:hidden"
            >
              {navItems.map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`} 
                  onClick={(e) => handleSmoothScroll(e, item.toLowerCase())}
                  className="text-2xl font-bold text-neutral-400 hover:text-white transition-colors"
                >
                  {item}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        {/* HERO SECTION */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-neutral-800/40 via-neutral-950 to-neutral-950 -z-10"></div>
          
          <div className="text-center z-10 px-6 mt-16">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter text-white mb-6"
            >
              Presented By <br/> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-500">
                Novadha.
              </span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg md:text-xl text-neutral-400 mb-10 max-w-2xl mx-auto font-light"
            >
              Focusing On Emorap Genre And Deep Meaning Of It.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4"
            >
              {/* Tombol dengan animasi scroll */}
              <a 
                href="#spotify" 
                onClick={(e) => handleSmoothScroll(e, 'spotify')}
                className="flex items-center space-x-2 bg-white text-black px-8 py-3.5 rounded-full font-bold hover:scale-105 transition-transform w-full sm:w-auto justify-center"
              >
                <PlayCircle className="w-5 h-5" />
                <span>Stream Now</span>
              </a>
              <a 
                href="#album" 
                onClick={(e) => handleSmoothScroll(e, 'album')}
                className="flex items-center space-x-2 border border-neutral-700 px-8 py-3.5 rounded-full font-bold hover:bg-neutral-800 transition-colors w-full sm:w-auto justify-center text-white"
              >
                <Disc3 className="w-5 h-5" />
                <span>Discography</span>
              </a>
            </motion.div>
          </div>
        </section>

        {/* SPOTIFY SECTION */}
        <section id="spotify" className="py-24 bg-neutral-900 border-t border-neutral-800/50">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <Headphones className="w-10 h-10 mx-auto text-red-600 mb-6" />
            <h2 className="text-3xl font-bold text-white mb-8">Now Playing</h2>
            
            <motion.div 
              key={activeSpotifyUrl}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="w-full max-w-2xl mx-auto overflow-hidden rounded-2xl shadow-2xl shadow-black/60 border border-neutral-800"
            >
              <iframe 
                title="Spotify Embed Player"
                style={{ borderRadius: '12px', background: 'transparent' }} 
                src={activeSpotifyUrl} 
                width="100%" 
                height="352" 
                frameBorder="0" 
                allowFullScreen={true} 
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
                loading="lazy"
              ></iframe>
            </motion.div>
          </div>
        </section>

        {/* ALBUM / DISCOGRAPHY GRID */}
        <section id="album" className="py-24 bg-neutral-950">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-white mb-12 flex items-center justify-center md:justify-start space-x-3">
              <Disc3 className="w-8 h-8 text-neutral-500" />
              <span>Discography</span>
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {albums.map((album, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ y: -8 }}
                  onClick={() => handlePlayTrack(album.spotifyUrl)}
                  className="bg-neutral-900 p-5 rounded-2xl border border-neutral-800 hover:border-red-600/50 transition-all group cursor-pointer shadow-lg hover:shadow-red-900/10"
                >
                  <div className="w-full aspect-square bg-neutral-800 rounded-xl mb-5 flex items-center justify-center group-hover:bg-neutral-800/80 transition-colors relative overflow-hidden">
                    <PlayCircle className="w-12 h-12 text-neutral-500 group-hover:text-white group-hover:scale-110 transition-all z-10" />
                    <div className="absolute inset-0 bg-gradient-to-tr from-red-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </div>
                  <h3 className="text-lg font-bold text-white truncate">{album.title}</h3>
                  <div className="flex justify-between items-center mt-2 text-sm text-neutral-400 font-medium">
                    <span className="bg-neutral-800 px-2 py-1 rounded-md text-xs">{album.type}</span>
                    <span>{album.year}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT FORM */}
        <section id="contact" className="py-24 bg-neutral-900 border-t border-neutral-800/50">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <User className="w-10 h-10 mx-auto text-neutral-500 mb-6" />
            <h2 className="text-3xl font-bold text-white mb-4">Contact Saya Untuk Kolaborasi</h2>
            <p className="text-neutral-400 mb-10 max-w-md mx-auto">
              Available for Collaboration Drop a message below.
            </p>
            
            <form className="space-y-5 max-w-xl mx-auto text-left" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  aria-label="Your Name"
                  className="w-full bg-neutral-950 border border-neutral-800 text-white px-5 py-3.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-red-600 focus:border-red-600 transition-all placeholder:text-neutral-600"
                  required
                />
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  aria-label="Email Address"
                  className="w-full bg-neutral-950 border border-neutral-800 text-white px-5 py-3.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-red-600 focus:border-red-600 transition-all placeholder:text-neutral-600"
                  required
                />
              </div>
              <textarea 
                rows={5} 
                placeholder="Tell me about your project..." 
                aria-label="Project Details"
                className="w-full bg-neutral-950 border border-neutral-800 text-white px-5 py-3.5 rounded-xl focus:outline-none focus:ring-1 focus:ring-red-600 focus:border-red-600 transition-all placeholder:text-neutral-600 resize-none"
                required
              ></textarea>
              <button 
                type="submit" 
                className="w-full flex items-center justify-center space-x-2 bg-white text-black font-bold px-6 py-4 rounded-xl hover:bg-gray-200 active:scale-[0.98] transition-all"
              >
                <span>Send Message</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-black py-16 border-t border-neutral-900 flex flex-col items-center justify-center">
        <h3 className="text-white font-bold tracking-widest text-sm mb-6 uppercase">SOCIAL</h3>
        
        <div className="flex items-center space-x-8 mb-8">
          <a href="#" aria-label="YouTube" className="text-white hover:text-red-600 transition-colors">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path d="M21.582,6.186c-0.23-0.86-0.908-1.538-1.768-1.768C18.254,4,12,4,12,4S5.746,4,4.186,4.418 c-0.86,0.23-1.538,0.908-1.768,1.768C2,7.746,2,12,2,12s0,4.254,0.418,5.814c0.23,0.86,0.908,1.538,1.768,1.768 C5.746,20,12,20,12,20s6.254,0,7.814-0.418c0.86-0.23,1.538-0.908,1.768-1.768C22,16.254,22,12,22,12S22,7.746,21.582,6.186z M9.996,15.005l0-6.01l5.418,3.005L9.996,15.005z"/>
            </svg>
          </a>
          <a href="#" aria-label="Spotify" className="text-white hover:text-green-500 transition-colors">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.587 14.424c-.18.295-.563.387-.857.207-2.35-1.434-5.305-1.76-8.786-.963-.335.077-.67-.133-.746-.467-.077-.334.132-.67.466-.746 3.824-.875 7.073-.496 9.716 1.115.293.18.386.563.207.854zm1.206-2.682c-.226.367-.706.482-1.072.257-2.687-1.652-6.785-2.13-9.965-1.166-.413.127-.848-.106-.973-.517-.125-.413.108-.848.52-.973 3.632-1.102 8.147-.568 11.234 1.328.366.226.48.707.256 1.07zm.116-2.835C14.693 8.98 9.36 8.76 5.46 9.945c-.496.15-1.018-.13-1.168-.625-.15-.495.13-1.018.625-1.168 4.45-1.355 10.36-1.105 14.15 1.146.446.264.593.838.33 1.282-.265.443-.838.59-1.282.327z"/>
            </svg>
          </a>
          <a href="#" aria-label="Twitter" className="text-white hover:text-gray-400 transition-colors">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.05c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
            </svg>
          </a>
          <a href="#" aria-label="Apple Music" className="text-white hover:text-gray-300 transition-colors">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path d="M16.142 2.038c-1.155.084-2.613.844-3.418 1.828-.684.821-1.31 2.081-1.085 3.197 1.258.077 2.664-.693 3.443-1.666.713-.884 1.295-2.186 1.06-3.359zM17.518 7.38c-1.428-1.246-3.856-1.176-5.266-.196-1.015.686-1.743 1.134-2.73 1.134-1.036 0-1.876-.483-2.905-1.162-1.393-.917-3.493-1.022-4.963.294-2.184 1.96-2.527 5.789-.861 8.764 1.309 2.345 3.325 5.565 5.922 5.565 1.421 0 2.114-.903 3.871-.903 1.701 0 2.31.882 3.843.882 2.352 0 4.2-2.793 5.488-5.383 1.561-3.178.63-6.524-2.399-8.995zm-2.023 6.902c-.112 1.631 1.218 2.667 1.421 2.821-.931 1.407-2.387 1.638-2.94 1.673-1.323.112-2.562-.805-3.234-.805-.672 0-2.002.959-3.472.931-1.848-.028-3.556-1.078-4.508-2.73-1.925-3.353-.497-8.316 1.365-10.99 1.428-2.058 3.514-2.821 5.047-2.835 1.512-.028 2.919 1.015 3.85 1.015.931 0 2.618-1.211 4.417-1.036 1.463.098 2.898.665 3.815 1.953-3.136 1.834-2.653 6.321-.763 8.003z"/>
            </svg>
          </a>
          <a href="#" aria-label="Instagram" className="text-white hover:text-pink-600 transition-colors">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
            </svg>
          </a>
          <a href="#" aria-label="Discord" className="text-white hover:text-indigo-500 transition-colors">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.05.05 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
            </svg>
          </a>
        </div>

        <p className="text-neutral-400 text-xs font-semibold tracking-widest mt-2 uppercase">
          ©2026 NOVADHA
        </p>
      </footer>
    </div>
  );
}