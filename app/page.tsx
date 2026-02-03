// src/app/page.tsx
import React from 'react';

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white selection:bg-cyan-500/30 overflow-x-hidden">
      
      {/* 1. ANIMATED RGB BACKGROUND GRADIENTS */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-900/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-900/20 rounded-full blur-[120px] animate-pulse [animation-delay:2s]" />
      </div>

      {/* 2. BOXED FULL-SIZE SEPARATED NAVBAR */}
      <nav className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
        <div className="flex gap-3 p-2 bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl">
          {['Home', 'Projects', 'Video', 'Contact'].map((item) => (
            <button
              key={item}
              className="px-6 py-2.5 rounded-xl bg-white/5 border border-white/5 hover:border-cyan-500/50 hover:bg-cyan-500/10 hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all duration-300 text-sm font-semibold tracking-wider uppercase"
            >
              {item}
            </button>
          ))}
        </div>
      </nav>

      {/* 3. FLOATING INTRO & BISMILLAH SECTION */}
      <section className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4">
        <div className="animate-bounce-slow flex flex-col items-center space-y-8">
          {/* Bismillah in Arabic */}
          <h1 className="text-6xl md:text-8xl font-serif text-emerald-400 drop-shadow-[0_0_15px_rgba(52,211,153,0.6)] text-center">
            بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ
          </h1>
          
          {/* Advanced RGB Animated Box */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-linear-to-r from-red-600 via-green-500 to-blue-600 rounded-2xl blur opacity-30 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-gradient-x"></div>
            <div className="relative px-12 py-16 bg-black rounded-2xl leading-none flex flex-col items-center border border-white/10">
              <h2 className="text-4xl md:text-6xl font-black bg-linear-to-r from-white to-gray-500 bg-clip-text text-transparent italic">
                hafiz sajid syed advo
              </h2>
              <p className="mt-4 text-cyan-400 font-mono tracking-tighter">
                 
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. MULTI-PIC PROJECT GRID */}
      <section className="relative z-10 py-20 max-w-7xl mx-auto px-6">
        <h3 className="text-2xl font-bold mb-12 flex items-center gap-4">
          <span className="w-12 h-0.5 bg-cyan-500"></span> RECENT WORKS
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((id) => (
            <div key={id} className="group relative aspect-3/4 overflow-hidden rounded-3xl border border-white/10 bg-neutral-900">
              <img 
                src={`https://picsum.photos/seed/tech${id}/600/800`} 
                alt="Project" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-6 left-6">
                <p className="text-xs text-cyan-400 font-mono">MODULE_0{id}</p>
                <h4 className="text-xl font-bold">DIGITAL ASSET</h4>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. YOUTUBE VIDEO SECTION */}
      <section className="relative z-10 py-20 px-6 max-w-5xl mx-auto">
        <div className="p-1 rounded-[2.5rem] bg-linear-to-br from-red-500 via-transparent to-blue-500">
          <div className="rounded-[2.4rem] overflow-hidden bg-black aspect-video relative group">
            <iframe
              className="w-full h-full opacity-80 group-hover:opacity-100 transition-opacity"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ" 
              title="Portfolio Video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </section>

      {/* 6. FLOATING SOCIAL SIDEBAR */}
      <aside className="fixed right-8 bottom-8 md:top-1/2 md:bottom-auto md:-translate-y-1/2 z-50 flex flex-col gap-4">
        {[
          { name: 'FB', color: 'hover:bg-blue-600' },
          { name: 'WA', color: 'hover:bg-green-500' },
          { name: 'GH', color: 'hover:bg-gray-700' },
          { name: 'YT', color: 'hover:bg-red-600' }
        ].map((social) => (
          <a
            key={social.name}
            href="#"
            className={`w-14 h-14 flex items-center justify-center rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md transition-all duration-500 hover:-translate-x-2 ${social.color} hover:text-white group`}
          >
            <span className="font-bold text-xs group-hover:scale-125 transition-transform">{social.name}</span>
          </a>
        ))}
      </aside>

      {/* FOOTER */}
      <footer className="relative z-10 py-10 text-center text-gray-500 text-sm border-t border-white/5">
        © 2026 Developed with Next.js & Pure CSS Animations
      </footer>
    </div>
  );
}