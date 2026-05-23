import { useState } from 'react'
import './App.css'

export default function App() {
  const [robotActive, setRobotActive] = useState(false);
  const [laptopSmiles, setLaptopSmiles] = useState(false);
  const [workModalOpen, setWorkModalOpen] = useState(false);

  // Link directories as defined in the drawing
  const links = [
    {
      title: 'janithper9@gmail.com',
      href: 'mailto:janithper9@gmail.com',
      icon: (
        <svg viewBox="0 0 32 32" className="link-icon w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 4 10 Q 16 8 28 10 Q 29 18 28 26 Q 16 28 4 26 Q 3 18 4 10 Z" />
          <path d="M 4 10 L 16 18 L 28 10" />
          <path d="M 4 26 L 12 18" />
          <path d="M 28 26 L 20 18" />
          <path d="M 9 10 L 9 6 Q 16 5 23 6 L 23 10" strokeWidth="1.5" />
          <path d="M 12 8 H 20" strokeWidth="1.5" />
        </svg>
      )
    },
    {
      title: 'my portfolio :)',
      href: 'https://janith-perera.pages.dev/',
      icon: (
        <svg viewBox="0 0 32 32" className="link-icon w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 4 10 L 4 26 L 28 26 L 28 10 Z" />
          <path d="M 4 10 L 12 10 L 14 6 L 22 6 L 24 10 L 28 10" />
          <path d="M 9 14 L 23 14" strokeWidth="1.5" />
          <path d="M 9 18 L 20 18" strokeWidth="1.5" />
          <path d="M 9 22 L 17 22" strokeWidth="1.5" />
        </svg>
      )
    },
    {
      title: 'follow me on linkedin',
      href: 'https://www.linkedin.com/in/janithperera04',
      icon: (
        <svg viewBox="0 0 32 32" className="link-icon w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 5 5 Q 16 3 27 5 Q 29 16 27 27 Q 16 29 5 27 Q 3 16 5 5 Z" />
          <path d="M 11 13 V 22" />
          <circle cx="11" cy="9" r="1.5" fill="currentColor" />
          <path d="M 16 13 V 22" />
          <path d="M 16 16 Q 19 13 21 16 V 22" />
        </svg>
      )
    },
    {
      title: 'follow me on github',
      href: 'https://github.com/JanithPer',
      icon: (
        <svg viewBox="0 0 32 32" className="link-icon w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 16 4 C 9 4, 4 9, 4 16 C 4 22, 8 27, 13 29 C 14 29, 14 28, 14 27 L 14 24 C 10 25, 9 23, 9 23 C 8 21, 7 20, 7 20 C 6 19, 6 18, 6 18 C 6 17, 7 17, 7 17 C 8 17, 9 18, 9 18 C 11 20, 13 19, 14 19 C 14 18, 15 18, 15 17 C 12 17, 10 16, 10 13 C 10 12, 11 11, 11 10 C 11 10, 10 8, 11 7 C 13 7, 14 8, 15 9 C 16 9, 17 9, 18 9 C 19 8, 20 7, 22 7 C 23 8, 22 10, 22 10 C 22 11, 23 12, 23 13 C 23 16, 21 17, 18 17 C 18 18, 19 18, 19 19 L 19 27 C 19 28, 19 29, 20 29 C 25 27, 28 22, 28 16 C 28 9, 23 4, 16 4 Z" />
        </svg>
      )
    },
    {
      title: 'follow me on x',
      href: 'https://x.com/thejanithperera',
      icon: (
        <svg viewBox="0 0 32 32" className="link-icon w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 6 6 L 26 26" />
          <path d="M 26 6 L 6 26" />
        </svg>
      )
    },
    {
      title: 'work with me',
      href: '#',
      modal: true,
      icon: (
        <svg viewBox="0 0 32 32" className="link-icon w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 6 12 H 26 V 26 H 6 Z" />
          <path d="M 12 12 V 8 H 20 V 12" />
          <circle cx="16" cy="18" r="2" />
          <path d="M 16 16 V 14" />
        </svg>
      )
    }
  ];

  return (
    <div className="desk-container min-h-screen flex items-center justify-center p-4 sm:p-8 md:p-12 overflow-hidden bg-[#efefef]">
      
      {/* Notebook ruled page wrapper */}
      <main className="notebook-page w-full max-w-[650px] bg-white relative px-8 sm:px-16 pt-14 pb-16 rounded-[4px] shadow-[0_15px_40px_rgba(0,0,0,0.15),_0_5px_15px_rgba(0,0,0,0.08),_0_0_0_1px_rgba(0,0,0,0.04),_10px_20px_0_#e0e0e0,-5px_-5px_15px_rgba(255,255,255,0.7)] select-none">
        
        {/* Three Hole Punches */}
        <div className="hole-punch top-[10%]"></div>
        <div className="hole-punch top-[50%]"></div>
        <div className="hole-punch top-[90%]"></div>

        {/* Red Margin Line */}
        <div className="red-margin"></div>

        {/* --- Header Section --- */}
        <header className="flex flex-col sm:flex-row items-center gap-6 mb-10 mt-4 pl-4 sm:pl-10 relative z-10">
          
          {/* Hand-drawn Profile Frame */}
          <div className="avatar-frame-container relative group cursor-pointer w-[110px] h-[110px]">
            {/* The Image inside the frame, styled to sit slightly offset to fit perfectly inside the sketched frame */}
            <img 
              src="/doodle-image-me.png" 
              alt="Janith Perera" 
              className="absolute inset-0 w-[94px] h-[94px] m-auto object-cover rounded-[8px]" 
              style={{
                // Subtle organic hand-drawn clip-path
                clipPath: 'polygon(6% 8%, 93% 5%, 95% 91%, 4% 94%)'
              }}
            />

            {/* Sketched Frame on top of the image */}
            <svg viewBox="0 0 120 120" className="absolute inset-0 w-full h-full pointer-events-none" fill="none" stroke="black" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
              {/* Double sketched outline for organic hand-drawn feel */}
              <path d="M 12 15 Q 60 8 108 15 Q 112 60 108 108 Q 60 112 12 108 Q 8 60 12 15 Z" />
              <path d="M 14 12 Q 60 11 106 12 Q 110 60 106 106 Q 60 110 14 106 Q 10 60 14 12 Z" strokeWidth="1.2" opacity="0.7" />
            </svg>

            {/* Sri Lankan Flag (Wavy, waves on hover) */}
            <div className="absolute -top-1 -right-2 transform rotate-[15deg] group-hover:animate-wave origin-bottom-left transition-all duration-300">
              <svg viewBox="0 0 30 18" className="w-[30px] h-[18px] shadow-[1px_2px_4px_rgba(0,0,0,0.15)] bg-white p-[1px] border border-black rounded-[1px]">
                {/* Yellow background base */}
                <rect x="0" y="0" width="30" height="18" fill="#FFD200" />
                {/* Left Green Stripe */}
                <rect x="1.5" y="1.5" width="3" height="15" fill="#006400" />
                {/* Left Orange Stripe */}
                <rect x="4.5" y="1.5" width="3" height="15" fill="#FF7F00" />
                {/* Maroon/Crimson Rectangle */}
                <rect x="9" y="1.5" width="19.5" height="15" fill="#800020" />
                {/* Bo Leaves (Simplified four gold dots in the corners) */}
                <circle cx="10.5" cy="3" r="0.6" fill="#FFD200" />
                <circle cx="27" cy="3" r="0.6" fill="#FFD200" />
                <circle cx="10.5" cy="15" r="0.6" fill="#FFD200" />
                <circle cx="27" cy="15" r="0.6" fill="#FFD200" />
                {/* Stylized Gold Lion holding a sword (Hand-drawn style) */}
                <rect x="15" y="8" width="6" height="3" rx="0.5" fill="#FFD200" />
                <circle cx="20.5" cy="7.5" r="1.2" fill="#FFD200" />
                <path d="M 15 8 Q 12 5 13 4" stroke="#FFD200" strokeWidth="0.6" fill="none" />
                {/* Legs */}
                <line x1="16" y1="11" x2="16" y2="13" stroke="#FFD200" strokeWidth="0.6" />
                <line x1="17.5" y1="11" x2="17.5" y2="13" stroke="#FFD200" strokeWidth="0.6" />
                <line x1="19" y1="11" x2="19" y2="13" stroke="#FFD200" strokeWidth="0.6" />
                <line x1="20" y1="11" x2="20" y2="13" stroke="#FFD200" strokeWidth="0.6" />
                {/* Sword */}
                <line x1="21.5" y1="7.5" x2="21.5" y2="4.5" stroke="#FFD200" strokeWidth="0.6" />
                <line x1="20.5" y1="5.5" x2="22.5" y2="5.5" stroke="#FFD200" strokeWidth="0.6" />
              </svg>
            </div>
          </div>

          {/* Heading Name & Laptop Doodle */}
          <div className="flex items-center gap-5 sm:gap-8 flex-wrap justify-center sm:justify-start">
            <h1 className="text-4xl sm:text-5xl font-bold tracking-wide font-sketch uppercase text-neutral-900 select-none">
              Janith <br className="hidden sm:block" /> Perera
            </h1>

            {/* Smiley Laptop Doodle */}
            <div 
              className="laptop-container cursor-pointer group hover:scale-105 transition-transform duration-200"
              onClick={() => setLaptopSmiles(!laptopSmiles)}
            >
              <svg viewBox="0 0 60 50" className="w-[55px] h-[45px]" fill="none" stroke="black" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                {/* Screen Outline */}
                <path d="M 12 12 Q 28 10 46 12 Q 44 28 42 30 Q 28 32 10 30 Q 11 21 12 12 Z" />
                {/* Inner Screen */}
                <path d="M 15 15 Q 28 13 43 15 Q 41 26 39 27 Q 28 29 13 27 Q 14 21 15 15 Z" strokeWidth="1.2" />
                
                {/* Smiley Face (Interactive face changes on click!) */}
                {laptopSmiles ? (
                  <>
                    {/* Winking face */}
                    <path d="M 21 18 L 24 20 M 24 18 L 21 20" strokeWidth="2" />
                    <circle cx="33" cy="19" r="1.5" fill="black" />
                    <path d="M 22 24 Q 28 28 33 23" strokeWidth="2.2" />
                  </>
                ) : (
                  <>
                    {/* Normal happy smiley */}
                    <circle cx="23" cy="19" r="1.5" fill="black" />
                    <circle cx="33" cy="19" r="1.5" fill="black" />
                    <path d="M 22 23 Q 28 27 32 23" strokeWidth="1.8" />
                  </>
                )}

                {/* Keyboard Base */}
                <path d="M 10 30 Q 28 32 42 30 Q 48 40 48 41 Q 28 44 4 41 Q 10 30 10 30 Z" />
                {/* Keys grid lines */}
                <path d="M 12 34 H 40 M 9 37 H 43 M 7 40 H 45" strokeWidth="1" />
                <path d="M 15 32 L 12 41 M 23 32 L 20 42 M 31 32 L 29 42 M 39 31 L 38 41" strokeWidth="0.8" />
              </svg>
            </div>
          </div>
        </header>

        {/* --- Links List --- */}
        <section className="links-section relative flex flex-col gap-[18px] max-w-[420px] mx-auto pl-4 sm:pl-10 z-10">
          
          {links.map((link, idx) => (
            <a 
              key={idx}
              href={link.href}
              target={link.modal ? undefined : "_blank"}
              rel={link.modal ? undefined : "noopener noreferrer"}
              onClick={link.modal ? (e) => { e.preventDefault(); setWorkModalOpen(true); } : undefined}
              className="hand-drawn-btn relative flex items-center justify-start gap-4 px-5 py-3 border-[2.5px] border-black rounded-[4px] bg-[#e5e5e5] text-lg sm:text-xl font-handwritten font-bold text-neutral-800 transition-all duration-200 outline-none select-none shadow-[2px_3px_0px_#000]"
              style={{
                // Subtle random rotations to enhance hand-drawn feel
                transform: `rotate(${(idx % 2 === 0 ? -0.8 : 0.8) + (idx * 0.15)}deg)`
              }}
            >
              <div className="icon-wrapper flex-shrink-0 text-black">
                {link.icon}
              </div>
              <span className={`btn-text ${!link.modal ? 'select-all' : ''}`}>{link.title}</span>
            </a>
          ))}

          {/* Doodle: Bio Intro Note and Connected Arrow (Left Side) */}
          <div className="absolute top-[0px] -left-[190px] hidden lg:block w-[180px] pointer-events-auto">
            {/* Note text */}
            <p className="font-handwritten text-[14px] font-bold text-black rotate-[-6deg] leading-snug select-none text-center">
              Third year <br />
              Software <br />
              Engineering <span className="inline-block animate-heartbeat text-[15px]">💻</span> <br />
              student from <br />
              <span className="relative inline-block">
                Sri Lanka. <span className="inline-block animate-heartbeat text-red-500">❤️</span>
                {/* Custom Hand-drawn Arrow physically connected to the text and pointing to the avatar */}
                <svg viewBox="0 0 60 60" className="absolute -top-10 -right-16 w-[55px] h-[55px] text-black overflow-visible" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M 5 45 Q 22 35 38 15" />
                  <path d="M 26 16 L 40 13 L 38 27" strokeWidth="2.2" />
                </svg>
              </span>
            </p>
          </div>


        </section>

        {/* --- Footer & Doodles Section --- */}
        <footer className="footer-section mt-14 pt-8 pl-4 sm:pl-10 relative flex justify-between items-end z-10 border-t border-dashed border-neutral-300">
          
          {/* Doodle: Blocky Minecraft Robot (Bottom Left) */}
          <div 
            className={`robot-doodle-container cursor-pointer relative ${robotActive ? 'robot-dancing' : 'hover:scale-[1.03]'} transition-transform`}
            onClick={() => setRobotActive(!robotActive)}
          >
            <svg viewBox="0 0 60 100" className="w-[60px] h-[95px]" fill="none" stroke="black" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              {/* Hair / Antennas */}
              <path d="M 24 6 V 0 M 30 6 V 0 M 36 6 V 0" strokeWidth="2" />
              {/* Head */}
              <path d="M 18 6 H 42 V 22 H 18 Z" />
              {/* Eyes */}
              <rect x="23" y="10" width="3" height="3" fill="black" />
              <rect x="34" y="10" width="3" height="3" fill="black" />
              {/* Neck */}
              <path d="M 28 22 H 32 V 26 H 28 Z" />
              {/* Body (3x3 grid) */}
              <path d="M 12 26 H 48 V 62 H 12 Z" />
              {/* Grid interior details */}
              <path d="M 12 38 H 48 M 12 50 H 48" strokeWidth="1.2" />
              <path d="M 24 26 V 62 M 36 26 V 62" strokeWidth="1.2" />
              {/* Arms */}
              {robotActive ? (
                <>
                  {/* Arms raised in celebration! */}
                  <path d="M 12 32 H 4 C 4 32, 2 12, 10 8" />
                  <path d="M 48 32 H 56 C 56 32, 58 12, 50 8" />
                </>
              ) : (
                <>
                  {/* Normal blocky arms down */}
                  <path d="M 12 32 H 5 V 50 H 12" />
                  <path d="M 48 32 H 55 V 50 H 48" />
                </>
              )}
              {/* Legs */}
              <path d="M 20 62 V 82 H 26 V 62" />
              <path d="M 34 62 V 82 H 40 V 62" />
            </svg>
            <span className="hidden sm:block absolute -top-4 -right-12 font-handwritten text-[10px] bg-yellow-100 px-1 border border-black rounded scale-75 whitespace-nowrap rotate-[6deg]">
              Click me!
            </span>
          </div>

          {/* Janith signature */}
          <div className="kyra-signature flex items-end gap-6 relative select-none">
            
            {/* Signature & Smiley Face Container */}
            <div className="flex items-center gap-2 pr-2">
              <span className="font-handwritten text-sm font-bold text-neutral-800 tracking-wide select-none">
                Designed by
              </span>
              
              <span className="font-handwritten text-lg font-bold text-neutral-900 tracking-wide select-none pl-1 pr-1">
                Janith.
              </span>

              {/* Janith Avatar Smile Icon */}
              <div className="kyra-avatar-container relative group cursor-pointer hover:rotate-12 transition-transform duration-200">
                <svg viewBox="0 0 32 32" className="w-[30px] h-[30px] text-black" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  {/* Head Circle */}
                  <path d="M 16 6 C 10 6, 6 10, 6 16 C 6 22, 10 26, 16 26 C 22 26, 26 22, 26 16 C 26 10, 22 6, 16 6 Z" />
                  {/* Eyes */}
                  <circle cx="12" cy="14" r="1.2" fill="black" />
                  <circle cx="20" cy="14" r="1.2" fill="black" />
                  {/* Smile */}
                  <path d="M 12 19 Q 16 23 20 19" strokeWidth="1.8" />
                </svg>
              </div>
            </div>

          </div>

        </footer>

      </main>

      {/* --- Work With Me Modal --- */}
      {workModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/40"
          onClick={() => setWorkModalOpen(false)}
        >
          <div
            className="notebook-page w-full max-w-[500px] bg-white relative px-8 sm:px-12 pt-10 pb-12 rounded-[4px] shadow-[0_15px_40px_rgba(0,0,0,0.25),_0_5px_15px_rgba(0,0,0,0.12),_0_0_0_1px_rgba(0,0,0,0.04)] select-none"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Hole Punches */}
            <div className="hole-punch top-[8%]"></div>
            <div className="hole-punch top-[50%]"></div>
            <div className="hole-punch top-[92%]"></div>

            {/* Red Margin Line */}
            <div className="red-margin"></div>

            {/* Close Button */}
            <button
              onClick={() => setWorkModalOpen(false)}
              className="absolute top-4 right-4 sm:top-5 sm:right-5 z-10 w-8 h-8 flex items-center justify-center border-[2.5px] border-black rounded-[4px] bg-[#e5e5e5] text-black hover:bg-neutral-300 transition-colors duration-200 shadow-[1px_2px_0px_#000]"
            >
              <svg viewBox="0 0 16 16" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M 3 3 L 13 13" />
                <path d="M 13 3 L 3 13" />
              </svg>
            </button>

            {/* Modal Content */}
            <div className="pl-4 sm:pl-10 pr-2">
              {/* Title */}
              <div className="flex items-center gap-3 mb-6 mt-4">
                <svg viewBox="0 0 32 32" className="w-8 h-8 flex-shrink-0 text-black" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M 6 12 H 26 V 26 H 6 Z" />
                  <path d="M 12 12 V 8 H 20 V 12" />
                  <circle cx="16" cy="18" r="2" />
                  <path d="M 16 16 V 14" />
                </svg>
                <h2 className="text-2xl sm:text-3xl font-bold font-sketch uppercase text-neutral-900 tracking-wide">
                  Work with me
                </h2>
              </div>

              {/* Body */}
              <div className="space-y-4 font-handwritten text-base sm:text-lg text-neutral-800 leading-relaxed">
                <p>
                  I'm always open to interesting projects, collaborations, and new opportunities.
                </p>
                <p>
                  Whether you need a software engineer, a creative problem solver, or just want to say hi — feel free to reach out!
                </p>

                {/* Contact Card */}
                <div className="mt-6 p-4 border-[2.5px] border-dashed border-black rounded-[4px] bg-[#f5f5f5]">
                  <p className="font-bold text-sm sm:text-base mb-2">
                    📬 Drop me a message:
                  </p>
                  <a
                    href="mailto:janithper9@gmail.com"
                    className="text-base sm:text-lg font-bold text-black underline underline-offset-4 decoration-2 decoration-dotted hover:text-neutral-600 transition-colors"
                  >
                    janithper9@gmail.com
                  </a>
                </div>

                {/* Doodle decoration */}
                <div className="flex justify-center mt-4 opacity-60">
                  <svg viewBox="0 0 80 20" className="w-40 h-6 text-black" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                    <path d="M 5 10 Q 15 2 25 10 Q 35 18 45 10 Q 55 2 65 10 Q 75 18 80 10" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}
