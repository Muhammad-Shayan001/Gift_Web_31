/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'motion/react';
import { Trophy, Heart, Star, Calendar, MapPin, Users, Target, Zap, ChevronDown } from 'lucide-react';
import confetti from 'canvas-confetti';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { generateFootballerImage } from './services/imageService';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const Scoreboard = ({ scoreA, scoreB, labelA = "HUSBAND", labelB = "WORLD" }: { scoreA: number, scoreB: number, labelA?: string, labelB?: string }) => (
  <div className="bg-zinc-900/90 border-2 border-zinc-700 rounded-lg p-4 font-mono shadow-2xl backdrop-blur-sm">
    <div className="flex items-center justify-between gap-8">
      <div className="text-center">
        <div className="text-[10px] text-zinc-500 uppercase tracking-widest mb-1">{labelA}</div>
        <div className="text-4xl font-bold text-emerald-500 tabular-nums">{scoreA}</div>
      </div>
      <div className="text-2xl font-bold text-zinc-600">:</div>
      <div className="text-center">
        <div className="text-[10px] text-zinc-500 uppercase tracking-widest mb-1">{labelB}</div>
        <div className="text-4xl font-bold text-white tabular-nums">{scoreB}</div>
      </div>
    </div>
    <div className="mt-2 text-[10px] text-center text-emerald-500/50 animate-pulse tracking-widest">
      MATCH IN PROGRESS
    </div>
  </div>
);

const Section = ({ children, className, id }: { children: React.ReactNode, className?: string, id?: string }) => (
  <section id={id} className={cn("min-h-screen relative flex flex-col items-center justify-center px-6 py-20", className)}>
    {children}
  </section>
);

export default function App() {
  const [heroImage, setHeroImage] = useState<string>('');
  const [kickoffImage, setKickoffImage] = useState<string>('');
  const [partnershipImage, setPartnershipImage] = useState<string>('');
  const [winningImage, setWinningImage] = useState<string>('');
  const [finalImage, setFinalImage] = useState<string>('');
  const [score, setScore] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const scale = useSpring(useTransform(scrollYProgress, [0, 0.1], [1, 0.8]), { stiffness: 100, damping: 30 });
  const opacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);

  useEffect(() => {
    const loadImages = async () => {
      const [hero, kickoff, partnership, winning, final] = await Promise.all([
        generateFootballerImage("Heroic footballer husband in a custom jersey, smiling, holding a golden ball, stadium background"),
        generateFootballerImage("Romantic first meeting at a football pitch, evening light, cinematic"),
        generateFootballerImage("Footballer couple walking together on a pitch, holding hands, wearing matching jerseys"),
        generateFootballerImage("Footballer scoring a spectacular overhead kick goal, glowing ball trail"),
        generateFootballerImage("Footballer husband celebrating a trophy win with his wife, fireworks in the background")
      ]);
      setHeroImage(hero || '');
      setKickoffImage(kickoff || '');
      setPartnershipImage(partnership || '');
      setWinningImage(winning || '');
      setFinalImage(final || '');
    };
    loadImages();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setScore(s => (s < 99 ? s + Math.floor(Math.random() * 2) : s));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const triggerConfetti = () => {
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  };

  return (
    <div ref={containerRef} className="relative bg-black font-sans selection:bg-emerald-500 selection:text-white">
      {/* Background Stadium Elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 stadium-glow opacity-50" />
        <div className="absolute top-0 left-0 w-full h-full grass-texture opacity-20" />
        
        {/* Animated Floodlights */}
        <div className="absolute top-0 left-1/4 w-1 h-screen bg-white/5 blur-xl -rotate-12 transform-gpu" />
        <div className="absolute top-0 right-1/4 w-1 h-screen bg-white/5 blur-xl rotate-12 transform-gpu" />
      </div>

      {/* Fixed Scoreboard */}
      <div className="fixed top-6 right-6 z-50 hidden md:block">
        <Scoreboard scoreA={score} scoreB={0} />
      </div>

      {/* 🌌 Opening Scene */}
      <Section className="z-10">
        <motion.div 
          style={{ scale, opacity }}
          className="text-center max-w-4xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="mb-8 relative inline-block"
          >
            <div className="absolute -inset-4 bg-emerald-500/20 blur-3xl rounded-full" />
            {heroImage ? (
              <img 
                src={heroImage} 
                alt="The Legend" 
                className="w-64 h-64 md:w-80 md:h-80 rounded-full border-4 border-emerald-500 object-cover shadow-[0_0_50px_rgba(16,185,129,0.3)] relative z-10"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-full border-4 border-emerald-500 bg-zinc-800 animate-pulse relative z-10" />
            )}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="absolute -top-4 -right-4 bg-emerald-500 p-3 rounded-full shadow-lg z-20"
            >
              <Star className="w-6 h-6 text-black fill-black" />
            </motion.div>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-5xl md:text-8xl font-black tracking-tighter uppercase mb-4 text-glow"
          >
            A Legend <br />
            <span className="text-emerald-500">Was Born Today</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="text-zinc-400 text-lg md:text-xl font-medium tracking-wide uppercase"
          >
            The Ultimate Player • The Perfect Partner • My Everything ❤️
          </motion.p>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="mt-20 flex flex-col items-center gap-2 text-zinc-500"
          >
            <span className="text-xs font-bold tracking-[0.3em] uppercase">Scroll to Kick-off</span>
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </motion.div>
      </Section>

      {/* 📖 Story Sections */}
      <div className="relative z-10">
        
        {/* 1. Kick-off (How We Met) */}
        <Section className="bg-zinc-950/50">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="flex items-center gap-3 text-emerald-500">
                <Zap className="w-6 h-6 fill-emerald-500" />
                <span className="text-sm font-bold tracking-widest uppercase">Match Minute: 00'</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-bold leading-tight">
                The Kick-off: <br />
                <span className="text-emerald-500 italic">Where it all began</span>
              </h2>
              <p className="text-zinc-400 text-lg leading-relaxed">
                Just like a perfectly timed through-ball, our paths crossed when I least expected it. 
                From that first conversation, I knew I had found my star player. You didn't just walk into my life; 
                you made a world-class entrance.
              </p>
              <div className="flex gap-4">
                <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-emerald-500" />
                  <div>
                    <div className="text-[10px] text-zinc-500 uppercase">Season Start</div>
                    <div className="text-sm font-bold">The First Day</div>
                  </div>
                </div>
                <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-emerald-500" />
                  <div>
                    <div className="text-[10px] text-zinc-500 uppercase">Venue</div>
                    <div className="text-sm font-bold">Our Special Spot</div>
                  </div>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-emerald-500/10 blur-2xl rounded-3xl" />
              {kickoffImage ? (
                <img 
                  src={kickoffImage} 
                  alt="Kickoff" 
                  className="rounded-3xl shadow-2xl border border-zinc-800 relative z-10 grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="aspect-square bg-zinc-900 rounded-3xl animate-pulse" />
              )}
            </motion.div>
          </div>
        </Section>

        {/* 2. Partnership (Our Journey) */}
        <Section>
          <div className="text-center mb-16">
            <div className="flex justify-center items-center gap-3 text-emerald-500 mb-4">
              <Users className="w-6 h-6" />
              <span className="text-sm font-bold tracking-widest uppercase">The Dream Team</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold">Our Unstoppable Partnership</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {[
              { title: "Defending Together", desc: "Through every challenge, we've stood strong as a wall.", icon: <Star className="w-6 h-6" /> },
              { title: "Perfect Assists", desc: "You always know exactly how to support my dreams.", icon: <Zap className="w-6 h-6" /> },
              { title: "Team Captain", desc: "Leading our family with love, strength, and wisdom.", icon: <Trophy className="w-6 h-6" /> }
            ].map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                viewport={{ once: true }}
                className="group bg-zinc-900/50 border border-zinc-800 p-8 rounded-3xl hover:border-emerald-500/50 transition-all duration-500"
              >
                <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-500 mb-6 group-hover:scale-110 transition-transform">
                  {card.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{card.title}</h3>
                <p className="text-zinc-500 leading-relaxed">{card.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-20 max-w-4xl mx-auto rounded-3xl overflow-hidden border border-zinc-800 shadow-2xl"
          >
            {partnershipImage ? (
              <img src={partnershipImage} alt="Partnership" className="w-full h-auto" referrerPolicy="no-referrer" />
            ) : (
              <div className="h-96 bg-zinc-900 animate-pulse" />
            )}
          </motion.div>
        </Section>

        {/* 3. Winning Moments */}
        <Section className="bg-zinc-950/50">
          <div className="grid md:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
             <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="order-2 md:order-1 relative"
            >
              <div className="absolute -inset-10 bg-emerald-500/20 blur-[100px] rounded-full animate-pulse" />
              {winningImage ? (
                <img src={winningImage} alt="Winning Moment" className="rounded-3xl shadow-2xl relative z-10" referrerPolicy="no-referrer" />
              ) : (
                <div className="aspect-video bg-zinc-900 rounded-3xl animate-pulse" />
              )}
              {/* Animated Ball Trail */}
              <motion.div
                animate={{ 
                  x: [0, 400, 0],
                  y: [0, -200, 0],
                  rotate: 720
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none"
              >
                <div className="w-12 h-12 bg-white rounded-full shadow-[0_0_30px_rgba(255,255,255,0.8)] flex items-center justify-center overflow-hidden">
                  <div className="w-full h-full border-4 border-black/10 rounded-full" />
                </div>
                <div className="absolute top-1/2 right-full w-32 h-1 bg-gradient-to-l from-white to-transparent blur-sm" />
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 md:order-2 space-y-6"
            >
              <div className="flex items-center gap-3 text-emerald-500">
                <Target className="w-6 h-6" />
                <span className="text-sm font-bold tracking-widest uppercase">Match Minute: 90'</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-bold leading-tight">
                Winning <br />
                <span className="text-emerald-500 italic">Moments</span>
              </h2>
              <p className="text-zinc-400 text-lg leading-relaxed">
                Every laugh we share, every goal we achieve together, and every time you hold me close—those are the 
                moments that define our victory. You're not just playing the game; you're winning at life, and I'm 
                your biggest fan in the front row.
              </p>
              <ul className="space-y-4">
                {[
                  "The way you make me laugh after a long day",
                  "Your unwavering support for my wildest ideas",
                  "The kindness you show to everyone around you"
                ].map((item, i) => (
                  <motion.li 
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3 text-zinc-300"
                  >
                    <div className="w-2 h-2 bg-emerald-500 rounded-full" />
                    {item}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </Section>

        {/* 🎉 Final Scene (Winning Goal) */}
        <Section className="overflow-hidden">
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            onViewportEnter={triggerConfetti}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="mb-12 relative inline-block">
               <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -inset-8 bg-emerald-500/30 blur-3xl rounded-full"
              />
              <Trophy className="w-32 h-32 md:w-48 md:h-48 text-emerald-500 relative z-10 drop-shadow-[0_0_30px_rgba(16,185,129,0.5)]" />
            </div>

            <h2 className="text-5xl md:text-8xl font-black tracking-tighter uppercase mb-8 leading-none">
              GOOOAAALLL! <br />
              <span className="text-emerald-500">Happy Birthday!</span>
            </h2>

            <p className="text-2xl md:text-4xl font-serif italic text-zinc-300 mb-12 leading-relaxed">
              “You are the ultimate goal of my life ❤️”
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
              {[
                { label: "Goals Scored", value: "∞" },
                { label: "Assists", value: "999+" },
                { label: "Clean Sheets", value: "100%" },
                { label: "Trophies", value: "1" }
              ].map((stat, i) => (
                <div key={i} className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl">
                  <div className="text-emerald-500 text-3xl font-bold mb-1">{stat.value}</div>
                  <div className="text-[10px] text-zinc-500 uppercase tracking-widest">{stat.label}</div>
                </div>
              ))}
            </div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={triggerConfetti}
              className="inline-flex items-center gap-3 bg-emerald-500 text-black px-10 py-5 rounded-full font-black uppercase tracking-widest cursor-pointer shadow-[0_0_30px_rgba(16,185,129,0.4)] hover:shadow-[0_0_50px_rgba(16,185,129,0.6)] transition-all"
            >
              Celebrate The Legend <Heart className="w-5 h-5 fill-black" />
            </motion.div>

            <div className="mt-20">
              {finalImage ? (
                <img src={finalImage} alt="Celebration" className="w-full max-w-2xl mx-auto rounded-3xl shadow-2xl border-4 border-emerald-500/20" referrerPolicy="no-referrer" />
              ) : (
                <div className="h-64 bg-zinc-900 animate-pulse rounded-3xl" />
              )}
            </div>
          </motion.div>
        </Section>
      </div>

      {/* Footer */}
      <footer className="relative z-10 py-12 border-t border-zinc-900 text-center text-zinc-600">
        <div className="flex justify-center items-center gap-4 mb-4">
          <div className="h-px w-12 bg-zinc-800" />
          <Heart className="w-4 h-4 text-emerald-500/50" />
          <div className="h-px w-12 bg-zinc-800" />
        </div>
        <p className="text-[10px] uppercase tracking-[0.5em]">Made with love for my MVP</p>
      </footer>
    </div>
  );
}
