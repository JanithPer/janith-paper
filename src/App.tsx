import { useState } from 'react'
import './App.css'

export default function App() {
  const [robotActive, setRobotActive] = useState(false);
  const [coffeeFilled, setCoffeeFilled] = useState(false);
  const [snailClicked, setSnailClicked] = useState(false);
  const [laptopSmiles, setLaptopSmiles] = useState(false);

  // Link directories as defined in the drawing
  const links = [
    {
      title: 'hey@kevin.tw',
      href: 'mailto:hey@kevin.tw',
      icon: (
        <svg viewBox="0 0 32 32" className="link-icon w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          {/* Main Envelope Body */}
          <path d="M 4 10 Q 16 8 28 10 Q 29 18 28 26 Q 16 28 4 26 Q 3 18 4 10 Z" />
          {/* Envelope Flap (open/closed sketchy blend) */}
          <path d="M 4 10 L 16 18 L 28 10" />
          {/* Seams */}
          <path d="M 4 26 L 12 18" />
          <path d="M 28 26 L 20 18" />
          {/* Letter Peeking Out slightly */}
          <path d="M 9 10 L 9 6 Q 16 5 23 6 L 23 10" strokeWidth="1.5" />
          <path d="M 12 8 H 20" strokeWidth="1.5" />
        </svg>
      )
    },
    {
      title: 'progressier.com',
      href: 'https://progressier.com',
      icon: (
        <svg viewBox="0 0 32 32" className={`link-icon w-8 h-8 ${snailClicked ? 'snail-pulse' : ''}`} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" onClick={(e) => { e.preventDefault(); setSnailClicked(!snailClicked); }}>
          {/* Snail shell / fortune cookie shell shape */}
          <path d="M 6 16 C 6 8, 14 5, 22 7 C 27 9, 28 15, 26 20 C 23 25, 15 27, 9 24 C 6 22, 6 19, 6 16 Z" />
          {/* Snail body or cookie fold */}
          <path d="M 9 20 C 13 14, 19 14, 23 20" />
          {/* Snail swirl */}
          <path d="M 12 16 C 14 12, 18 12, 19 16 C 18 19, 14 19, 13 16 C 14 14, 16 14, 17 16" strokeWidth="1.8" />
        </svg>
      )
    },
    {
      title: 'coronavirus.app',
      href: 'https://coronavirus.app',
      icon: (
        <svg viewBox="0 0 32 32" className="link-icon w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          {/* Concentric Swirl */}
          <path d="M 16 16 C 18 16, 18 14, 16 14 C 13 14, 13 18, 16 18 C 20 18, 20 12, 16 12 C 10 12, 10 20, 16 20 C 23 20, 23 10, 16 10 C 8 10, 8 22, 16 22 C 25 22, 25 8, 16 8" />
        </svg>
      )
    },
    {
      title: 'buy me a coffee',
      href: 'https://www.buymeacoffee.com',
      icon: (
        <svg viewBox="0 0 32 32" className="link-icon w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" onClick={(e) => { e.preventDefault(); setCoffeeFilled(!coffeeFilled); }}>
          {/* Mug Outline */}
          <path d="M 8 12 L 24 12 L 22 24 C 21 26, 11 26, 10 24 Z" fill={coffeeFilled ? '#8B5A2B' : 'none'} className="transition-colors duration-500" />
          {/* Handle */}
          <path d="M 24 14 C 28 14, 28 20, 24 22" />
          {/* Saucer */}
          <path d="M 6 25 Q 16 28 26 25" />
          {/* Steam rising */}
          <path d="M 11 9 Q 13 6 11 3" className="steam-line steam-1" />
          <path d="M 16 9 Q 18 5 16 2" className="steam-line steam-2" />
          <path d="M 21 9 Q 23 6 21 3" className="steam-line steam-3" />
        </svg>
      )
    },
    {
      title: 'read me on medium',
      href: 'https://medium.com',
      icon: (
        <svg viewBox="0 0 32 32" className="link-icon w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          {/* Open Book Pages */}
          <path d="M 16 26 C 12 24, 7 24, 4 25 L 4 10 C 7 9, 12 9, 16 11 Z" />
          <path d="M 16 26 C 20 24, 25 24, 28 25 L 28 10 C 25 9, 20 9, 16 11 Z" />
          {/* Binding */}
          <path d="M 16 11 L 16 26" />
          {/* Text scribbles */}
          <path d="M 7 13 H 13 M 6 16 H 13 M 7 19 H 11 M 6 22 H 12" strokeWidth="1.5" />
          <path d="M 19 13 H 25 M 19 16 H 26 M 19 19 H 23 M 19 22 H 25" strokeWidth="1.5" />
        </svg>
      )
    },
    {
      title: 'follow me on linkedin',
      href: 'https://linkedin.com',
      icon: (
        <svg viewBox="0 0 32 32" className="link-icon w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          {/* Box outline */}
          <path d="M 5 5 Q 16 3 27 5 Q 29 16 27 27 Q 16 29 5 27 Q 3 16 5 5 Z" />
          {/* Sketchy "i" */}
          <path d="M 11 13 V 22" />
          <circle cx="11" cy="9" r="1.5" fill="currentColor" />
          {/* Sketchy "n" */}
          <path d="M 16 13 V 22" />
          <path d="M 16 16 Q 19 13 21 16 V 22" />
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
          <div className="avatar-frame-container relative group cursor-pointer">
            <svg viewBox="0 0 120 120" className="w-[110px] h-[110px]" fill="none" stroke="black" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
              {/* Double sketched outline for organic hand-drawn feel */}
              <path d="M 12 15 Q 60 8 108 15 Q 112 60 108 108 Q 60 112 12 108 Q 8 60 12 15 Z" />
              <path d="M 14 12 Q 60 11 106 12 Q 110 60 106 106 Q 60 110 14 106 Q 10 60 14 12 Z" strokeWidth="1.2" opacity="0.7" />

              {/* Head outline */}
              <path d="M 40 48 Q 38 78 60 78 Q 82 78 80 48" />
              
              {/* Hair */}
              <path d="M 41 42 Q 43 28 50 30 Q 56 22 62 26 Q 70 23 76 28 Q 79 26 81 42" strokeWidth="2" />
              <path d="M 45 36 L 47 28 M 53 32 L 56 24 M 64 30 L 66 22 M 72 32 L 75 25 M 78 37 L 81 29" strokeWidth="1.5" />

              {/* Ears */}
              <path d="M 40 50 Q 34 52 38 58" />
              <path d="M 80 50 Q 86 52 82 58" />

              {/* Glasses */}
              <path d="M 46 48 Q 46 38 56 38 Q 62 38 62 48 Q 62 54 56 54 Q 46 54 46 48 Z" strokeWidth="2" />
              <path d="M 66 48 Q 66 38 76 38 Q 82 38 82 48 Q 82 54 76 54 Q 66 54 66 48 Z" strokeWidth="2" />
              <path d="M 62 46 H 66" strokeWidth="2" />
              <path d="M 46 46 H 40" />
              <path d="M 82 46 H 86" />

              {/* Eyes */}
              <circle cx="54" cy="46" r="1.5" fill="black" />
              <circle cx="74" cy="46" r="1.5" fill="black" />

              {/* Nose */}
              <path d="M 63 47 Q 65 58 59 58" strokeWidth="2" />

              {/* Mustache */}
              <path d="M 52 64 Q 63 62 74 64" strokeWidth="3" />

              {/* Beard (scribbly hand-drawn pattern) */}
              <path d="M 39 55 Q 36 78 44 86 Q 52 94 63 94 Q 74 94 82 86 Q 90 78 87 55 Q 83 74 76 82 Q 70 88 63 88 Q 56 88 50 82 Q 43 74 39 55 Z" />
              {/* Beard scribbles */}
              <path d="M 46 72 Q 44 80 52 84 M 50 80 Q 56 86 64 85 M 60 84 Q 68 85 74 81 M 70 78 Q 78 80 78 72 M 55 86 Q 63 91 70 86" strokeWidth="1.2" opacity="0.8" />

              {/* Neck & Shoulders */}
              <path d="M 52 89 V 98 M 74 89 V 98" />
              <path d="M 45 101 Q 30 106 20 115" />
              <path d="M 81 101 Q 96 106 106 115" />
              <path d="M 52 98 Q 63 103 74 98" />
            </svg>

            {/* Taiwan Flag (Wavy, waves on hover) */}
            <div className="absolute -top-1 -right-2 transform rotate-[15deg] group-hover:animate-wave origin-bottom-left transition-all duration-300">
              <svg viewBox="0 0 24 16" className="w-[28px] h-[19px] shadow-[1px_2px_4px_rgba(0,0,0,0.15)] bg-white p-[1px] border border-black rounded-[1px]">
                {/* Red BG */}
                <rect x="0" y="0" width="24" height="16" fill="#FE2C3C" />
                {/* Blue Canton */}
                <rect x="0" y="0" width="12" height="8" fill="#002C9C" />
                {/* White Sun */}
                <circle cx="6" cy="4" r="1.6" fill="white" />
                <path d="M 6 1.8 L 6 6.2 M 3.8 4 H 8.2 M 4.4 2.4 L 7.6 5.6 M 4.4 5.6 L 7.6 2.4 M 5.2 2.1 L 6.8 5.9 M 5.2 5.9 L 6.8 2.1 M 4.1 3.2 H 7.9 M 4.1 4.8 H 7.9" stroke="white" strokeWidth="0.5" />
              </svg>
            </div>
          </div>

          {/* Heading Name & Laptop Doodle */}
          <div className="flex items-center gap-5 sm:gap-8 flex-wrap justify-center sm:justify-start">
            <h1 className="text-4xl sm:text-5xl font-bold tracking-wide font-sketch uppercase text-neutral-900 select-none">
              Kevin <br className="hidden sm:block" /> Basset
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
              target="_blank"
              rel="noopener noreferrer"
              className="hand-drawn-btn relative flex items-center justify-start gap-4 px-5 py-3 border-[2.5px] border-black rounded-[4px] bg-[#e5e5e5] text-lg sm:text-xl font-handwritten font-bold text-neutral-800 transition-all duration-200 outline-none select-none shadow-[2px_3px_0px_#000]"
              style={{
                // Subtle random rotations to enhance hand-drawn feel
                transform: `rotate(${(idx % 2 === 0 ? -0.8 : 0.8) + (idx * 0.15)}deg)`
              }}
            >
              <div className="icon-wrapper flex-shrink-0 text-black">
                {link.icon}
              </div>
              <span className="btn-text select-all">{link.title}</span>
            </a>
          ))}

          {/* Doodle: Why does it look like a snail? Arrow and Note (Left Side) */}
          <div className="absolute top-[48px] -left-[140px] hidden lg:block w-[140px] pointer-events-auto">
            {/* Note text */}
            <p className="font-handwritten text-[13px] font-bold text-black rotate-[-8deg] leading-tight select-none">
              why does IT <br /> look like A <br />
              <span className="flex items-center gap-1 group cursor-pointer hover:text-red-500 transition-colors" onClick={() => setSnailClicked(!snailClicked)}>
                SNAIL <span className="text-red-500 animate-heartbeat">❤️</span>
              </span>
            </p>
            {/* Hand-drawn Arrow pointing to the snail button */}
            <svg viewBox="0 0 80 50" className="w-[70px] h-[45px] mt-1 ml-6 text-black" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M 12 12 Q 45 5 58 24" />
              <path d="M 48 20 L 59 25 L 56 14" strokeWidth="2.2" />
            </svg>
          </div>

          {/* Doodle: Black Cursor (Right Side) */}
          <div className="absolute top-[105px] -right-[50px] pointer-events-none float-animation hidden sm:block">
            <svg viewBox="0 0 24 24" className="w-[30px] h-[30px] text-black" fill="currentColor" stroke="black" strokeWidth="1.5">
              {/* Hand-drawn cursor pointer */}
              <path d="M 2 2 L 19 9 L 12 11 L 17 19 L 13 21 L 8 13 L 2 17 Z" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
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

          {/* Kyra signature with hand-drawn arrows */}
          <div className="kyra-signature flex items-end gap-6 relative select-none">
            
            {/* Arrows pointing down to Kyra */}
            <div className="absolute bottom-[44px] right-[10px] w-[140px] pointer-events-none hidden sm:block">
              {/* "That's me" note and arrow */}
              <span className="absolute -top-[14px] left-[15px] font-handwritten text-[13px] font-bold text-black rotate-[-3deg] select-none">
                ThAt's me
              </span>
              <svg viewBox="0 0 50 40" className="absolute top-[2px] left-[35px] w-[35px] h-[30px] text-black" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M 10 2 Q 22 18 10 32" />
                <path d="M 4 23 L 9 33 L 18 28" strokeWidth="2.5" />
              </svg>

              {/* "I'm 6" note and arrow */}
              <span className="absolute -top-[16px] right-[24px] font-handwritten text-[14px] font-bold text-black rotate-[5deg] select-none">
                I'm 6
              </span>
              <svg viewBox="0 0 50 40" className="absolute top-[2px] right-[20px] w-[35px] h-[30px] text-black" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M 35 2 Q 18 16 12 30" />
                <path d="M 19 28 L 10 31 L 11 20" strokeWidth="2.5" />
              </svg>
            </div>

            {/* Signature & Smiley Face Container */}
            <div className="flex items-center gap-2 pr-2">
              <span className="font-handwritten text-sm font-bold text-neutral-800 tracking-wide select-none">
                design by
              </span>
              
              {/* Kyra Avatar Smile Icon */}
              <div className="kyra-avatar-container relative group cursor-pointer hover:rotate-12 transition-transform duration-200">
                <svg viewBox="0 0 32 32" className="w-[30px] h-[30px] text-black" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  {/* Hair / Head Circle */}
                  <path d="M 16 6 C 10 6, 6 10, 6 16 C 6 22, 10 26, 16 26 C 22 26, 26 22, 26 16 C 26 10, 22 6, 16 6 Z" />
                  {/* Pig tails */}
                  <path d="M 6 12 Q 1 10 3 16" />
                  <path d="M 26 12 Q 31 10 29 16" />
                  {/* Eyes */}
                  <circle cx="12" cy="14" r="1.2" fill="black" />
                  <circle cx="20" cy="14" r="1.2" fill="black" />
                  {/* Smile */}
                  <path d="M 12 19 Q 16 23 20 19" strokeWidth="1.8" />
                </svg>
              </div>

              <span className="font-handwritten text-lg font-bold text-neutral-900 tracking-wide select-none pl-1">
                Kyra
              </span>
            </div>

          </div>

        </footer>

      </main>

    </div>
  )
}
