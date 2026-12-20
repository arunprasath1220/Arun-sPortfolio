import React, { useState, useEffect } from 'react';
import { Quote, Rocket, Zap, Target, Star } from 'lucide-react';
import postcardImg1 from '../../assets/postcardimg1.jpg';
import postcardImg2 from '../../assets/postcardimg2.jpg';
import postcardImg3 from '../../assets/postcardimg3.jpg';
import postcardImg4 from '../../assets/postcardimg4.jpg';
import Reveal from '../../components/Reveal/Reveal';
import SectionBackdrop from '../../components/SectionBackdrop/SectionBackdrop';

const Feedback = () => {
  // Testimonial list (Inspired by Great Minds)
  const feedbacks = [
    {
      id: 1,
      name: 'Albert Einstein',
      role: 'Theoretical Physicist',
      text: "Life is like riding a bicycle. To keep your balance, you must keep moving. Learn from yesterday, live for today, hope for tomorrow. The important thing is never to stop questioning.",
      imageUrl: postcardImg1,
    },
    {
      id: 2,
      name: 'Robert H. Schuller',
      role: 'Author & Speaker',
      text: "Tough times never last, but tough people do. Success is never ending, failure is never final. It is courage that counts.",
      imageUrl: postcardImg2,
    },
    {
      id: 3,
      name: 'U Thant',
      role: 'Diplomat & UN Secretary-General',
      text: "Peace can only last where human rights are respected, where the people are fed, and where individuals and nations are free. Lasting progress is built on understanding, compassion, and cooperation among all people.",
      imageUrl: postcardImg3,
    },
    {
      id: 4,
      name: 'Nelson Mandela',
      role: 'Leader & Statesman',
      text: "The greatest glory in living lies not in never falling, but in rising every time we fall. Courage is not the absence of fear, but the triumph over it. What matters is the willingness to keep moving forward despite every challenge.",
      imageUrl: postcardImg4,
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  // Auto-advance testimonial and image selection every 10 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % feedbacks.length);
    }, 10000);

    return () => clearInterval(timer);
  }, [activeIndex, feedbacks.length]);

  // Accordions list (Why Me?)
  const [openAccordion, setOpenAccordion] = useState(0);

  const accordions = [
    {
      id: 0,
      icon: <Rocket size={16} className="text-neutral-300 shrink-0" />,
      title: 'PASSION FOR BUILDING',
      desc: "I don't just write code—I build solutions. From AI-powered applications to full-stack web platforms, I enjoy turning ideas into products that solve real-world problems.",
    },
    {
      id: 1,
      icon: <Zap size={16} className="text-neutral-300 shrink-0" />,
      title: 'FAST LEARNER & PROBLEM SOLVER',
      desc: "I quickly adapt to new technologies and love tackling challenging problems. Whether it's debugging, optimizing systems, or learning a new framework, I embrace every opportunity to grow.",
    },
    {
      id: 2,
      icon: <Target size={16} className="text-neutral-300 shrink-0" />,
      title: 'DRIVEN BY IMPACT',
      desc: "I'm passionate about creating scalable, user-focused software. My goal is to contribute to meaningful products, continuously improve my skills, and deliver value through clean, efficient, and innovative solutions.",
    },
  ];

  // Our life quotes — each one starts with the letters A, N, U
  const lifeQuotes = [
    "Always build for the person who needs it most. Until an idea reaches them, it's only a thought.",
    "Not winning doesn't make an idea smaller. Every miss is only the distance left to the win.",
    "Understanding solves half a problem. Clear communication solves the rest.",
  ];

  const toggleAccordion = (id) => {
    if (openAccordion === id) {
      setOpenAccordion(-1);
    } else if (openAccordion !== -1) {
      // Close open card first to avoid height overlap
      setOpenAccordion(-1);
      setTimeout(() => {
        setOpenAccordion(id);
      }, 300);
    } else {
      setOpenAccordion(id);
    }
  };

  return (
    <section id="feedback" className="w-full bg-[#3a3a3a] py-24 text-left border-b border-neutral-800 relative overflow-hidden">
      <SectionBackdrop variant="mindset" />
      <div className="w-full max-w-[1200px] mx-auto px-8 relative z-10">
        
        {/* Section Heading with double underlines matching Services section */}
        <Reveal direction="down">
          <div className="text-center mb-20">
            <h2 className="font-sans font-bold text-3xl tracking-widest text-white uppercase">MINDSET & INSPIRATION</h2>
            <div className="w-24 h-[1px] bg-white/40 mx-auto mt-3 relative">
              <div className="w-12 h-[1px] bg-white mx-auto mt-[3px]"></div>
            </div>
          </div>
        </Reveal>

        {/* Bottom Grid: Why Me? + Inspired by Great Minds */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Column: Why Me? (Accordion Collapsible groups) */}
          <Reveal direction="right" delay={0.4} className="flex flex-col gap-6">
            <h3 className="font-sans text-xl font-medium text-neutral-300 tracking-wider">
              WHY <span className="font-extrabold text-white">ME?</span>
            </h3>
            
            <div className="w-16 h-[1px] bg-white/30 mt-[-8px] mb-4"></div>

            <div className="flex flex-col gap-4 w-full min-h-[290px]">
              {accordions.map((acc) => {
                const isOpen = openAccordion === acc.id;
                return (
                  <div key={acc.id} className={`border transition-colors duration-300 ${isOpen ? 'border-white/40 bg-black/25' : 'border-white/15 bg-black/10 hover:border-white/30'}`}>
                    {/* Accordion Trigger Header */}
                    <button
                      className="w-full flex justify-between items-center p-4 text-xs font-bold uppercase tracking-widest text-neutral-100 hover:text-white transition-colors duration-200 outline-none cursor-pointer"
                      onClick={() => toggleAccordion(acc.id)}
                    >
                      <div className="flex items-center gap-3">
                        {acc.icon}
                        <span>{acc.title}</span>
                      </div>
                      <span className={`text-base font-medium transition-transform duration-300 leading-none ${isOpen ? 'rotate-45 text-white' : 'text-neutral-300'}`}>+</span>
                    </button>
                    
                    {/* Accordion Content pane with smooth CSS grid height transition */}
                    <div 
                      className={`grid transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden ${
                        isOpen ? 'grid-rows-[1fr] opacity-100 border-t border-white/15' : 'grid-rows-[0fr] opacity-0 border-t-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="p-4 pt-3">
                          <p className="text-neutral-200 text-xs leading-relaxed">
                            {acc.desc}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>

          {/* Right Column: Inspired by Great Minds (Clean unboxed layout with fixed height) */}
          <Reveal direction="left" delay={0.4} className="flex flex-col gap-6">
            <h3 className="font-sans text-xl font-medium text-neutral-300 tracking-wider">
              INSPIRED BY <span className="font-extrabold text-white">GREAT MINDS</span>
            </h3>

            <div className="w-16 h-[1px] bg-white/30 mt-[-8px] mb-4"></div>

            {/* Testimonial area with fixed height to prevent layout shifting */}
            <div className="h-[190px] max-sm:h-auto max-sm:min-h-[300px] flex flex-col justify-between w-full">
              <div key={activeIndex} className="flex flex-col justify-between h-full max-sm:flex-1 max-sm:gap-4 w-full">
                <div className="flex gap-4 items-start">
                  <div className="text-neutral-300 shrink-0 pt-1">
                    <Quote size={40} className="stroke-1" />
                  </div>
                  <p className="text-neutral-100 text-sm leading-relaxed italic animate-cinematic-quote">
                    "{feedbacks[activeIndex].text}"
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-white/15 pt-4 pl-14 max-sm:pl-0 max-sm:flex-col max-sm:items-start max-sm:gap-2 animate-cinematic-author">
                  <span className="text-white text-xs font-bold tracking-widest uppercase">
                    {feedbacks[activeIndex].name}, <span className="font-medium text-neutral-300">{feedbacks[activeIndex].role}</span>
                  </span>
                  <span className="font-mono text-[10px] text-neutral-300">
                    0{activeIndex + 1} / 0{feedbacks.length}
                  </span>
                </div>
              </div>
            </div>

            {/* Square Clickable Avatars Grid row with auto-selection & 10s progress bar */}
            <div className="flex gap-3 pl-14 max-sm:pl-0 max-sm:mt-2">
              {feedbacks.map((fb, idx) => (
                <button
                  key={fb.id}
                  className={`relative overflow-hidden w-14 h-14 border p-0.5 cursor-pointer bg-neutral-800 transition-all duration-300 ${
                    activeIndex === idx 
                      ? 'border-white scale-105 shadow-md shadow-white/10' 
                      : 'border-white/30 opacity-60 hover:opacity-100'
                  }`}
                  onClick={() => setActiveIndex(idx)}
                >
                  <img 
                    src={fb.imageUrl} 
                    alt={fb.name}
                    className={`w-full h-full object-cover transition-all duration-300 ${
                      activeIndex === idx ? 'grayscale-0' : 'grayscale'
                    }`}
                  />
                  {activeIndex === idx && (
                    <div className="absolute bottom-0 left-0 h-[2px] bg-white animate-timer-progress" />
                  )}
                </button>
              ))}
            </div>
          </Reveal>

        </div>

        {/* Our Life Quote: three quotes starting with A, N, U */}
        <Reveal direction="up" delay={0.2}>
          <div className="mt-10 pt-10 border-t border-white/15 flex flex-col gap-6">
            <h3 className="font-sans text-xl font-medium text-neutral-300 tracking-wider">
              OUR <span className="font-extrabold text-white">LIFE QUOTE</span>
            </h3>

            <div className="w-16 h-[1px] bg-white/30 mt-[-8px] mb-4"></div>

            {/* Open pull-quotes: no boxes, serif italic type, hairline dividers */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-y-8 md:divide-x divide-white/15">
              {lifeQuotes.map((text, idx) => (
                <Reveal key={idx} direction="up" delay={idx * 0.15} className="md:px-8 md:first:pl-0 md:last:pr-0">
                  <figure className="group">
                    <span className="block font-serif text-5xl h-7 leading-none text-white/25 group-hover:text-white/60 transition-colors duration-500 select-none" aria-hidden="true">&ldquo;</span>
                    <blockquote className="font-serif italic text-xl leading-snug text-neutral-300 group-hover:text-neutral-100 transition-colors duration-500 mt-1">
                      <span className="font-bold text-white">{text.charAt(0)}</span>{text.slice(1)}
                    </blockquote>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
};

export default Feedback;

