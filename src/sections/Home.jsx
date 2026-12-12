import { useState } from 'react';

export default function Home() {
  // Image toggle karne ke liye state yahan rahegi
  const [imgsrc, setImgSrc] = useState('image.png');

  return (
    <section id="home" className="min-h-screen w-full flex flex-col md:flex-row items-center justify-center px-8 md:px-16 relative bg- rgb(11, 11, 67)-500">
      
      {/* Left Side: Text and Intro */}
      <div className="flex-1 flex flex-col justify-center text-center md:text-left order-2 md:order-1 relative z-20">
        <h2 className="text-2xl md:text-4xl text-white font-medium mb-2">
          Hello, I'm
        </h2>
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-wide">
          Anamika Maurya
        </h1>
       <h3 className="text-2xl md:text-4xl font-extrabold tracking-[0.2em] mb-6 bg-gradient-to-r from-rose-400 via-fuchsia-400 to-indigo-400 bg-clip-text text-transparent uppercase text-center md:text-left">
           Full Stack Developer
        </h3>

        <p className="text-white-500 max-w-lg text-base md:text-lg mb-8 leading-relaxed">
          My name is Anamika Maurya. I am learning web development course. I live in Lalabagh, Lucknow.
        </p>
        <div>
         <div className="relative inline-flex group">
  <div className="absolute -inset-1 bg-gradient-to-r from-teal-500 via-cyan-400 to-emerald-500 rounded-full blur-md opacity-70 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
  
  <button 
    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
    className="relative inline-flex items-center justify-center px-8 py-3.5 text-base font-bold text-teal-400 bg-neutral-950 rounded-full tracking-wider border border-teal-500/30 transition-all duration-300 group-hover:text-white group-hover:border-transparent group-hover:scale-105 active:scale-95 shadow-purple-xl"
  >
    <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-teal-500 via-cyan-500 to-emerald-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></span>
    
    
    <span className="flex items-center gap-2">
      Contact me
      <svg xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform duration-300">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
      </svg>
    </span>
  </button>
</div>
        </div>
      </div>

    
   
<div className="flex-1 flex justify-center lg:justify-end items-center order-1 md:order-2 relative group">

  {/* Premium background glow */}
  <div className="absolute w-80 h-80 md:w-[430px] md:h-[430px] bg-purple-500/10 rounded-full blur-[90px] group-hover:bg-amber-500/15 transition-all duration-1000"></div>

  <div className="relative w-72 h-72 md:w-[370px] md:h-[370px] flex items-center justify-center">

    {/* Rotating outer ring */}
    <div className="absolute inset-0 rounded-full border border-dashed border-amber-500/40 animate-[spin_30s_linear_infinite] group-hover:border-amber-400/80 transition-colors duration-700"></div>

    {/* Outer glow */}
    <div className="absolute inset-4 rounded-full bg-gradient-to-br from-amber-500 via-purple-500 to-cyan-500 blur-md opacity-30 group-hover:opacity-70 group-hover:blur-xl transition-all duration-700"></div>

    {/* Photo frame */}
    <div className="absolute inset-5 rounded-full bg-gradient-to-br from-amber-400 via-purple-500 to-cyan-400 p-[3px] shadow-2xl group-hover:scale-[1.04] transition-all duration-700">

      <div
        className="w-full h-full rounded-full overflow-hidden bg-gray-950 relative"
        onMouseLeave={() => setImgSrc('image.png')}
      >

        <img
          src={imgsrc}
          alt="My portfolio picture"
          className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-1000 ease-out"
        />

        {/* Luxury shine overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/10 via-transparent to-white/20 opacity-40 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>

      </div>
    </div>

    {/* Floating golden dot */}
    <div className="absolute top-8 right-8 w-3 h-3 rounded-full bg-amber-400 shadow-[0_0_20px_5px_rgba(251,191,36,0.5)] group-hover:scale-150 transition-transform duration-500"></div>

    {/* Small accent */}
    <div className="absolute bottom-8 left-5 w-3 h-3 rounded-full bg-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.7)]"></div>

  </div>
</div>

    </section>
  );
}