"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function About() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 75%",
      }
    });

    // Animate Header
    tl.fromTo(".about-header > *", 
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.2 }
    )
    // Animate Left Card
    .fromTo(".about-card",
      { opacity: 0, x: -50 },
      { opacity: 1, x: 0, duration: 0.8, ease: "power3.out" },
      "-=0.4"
    )
    // Animate Right Content (Text, Tech Stack, Experience)
    .fromTo(".about-content > *",
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power2.out", stagger: 0.1 },
      "-=0.6"
    );
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="py-24 bg-brand-dark border-y border-white/5 overflow-hidden" data-purpose="about-section" id="about">
      <div className="max-w-7xl mx-auto px-6">
        <div className="about-header text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">About Me</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">I build intuitive digital products—intensive, high-performing, and made through collaboration.</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left: Profile Info Card */}
          <div className="about-card card-border p-8 rounded-3xl">
            <div className="flex items-center gap-6 mb-8">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_Q6sJPOZy5_QuK7Jud4Nh1fS1fgdKfZIAqsJAOZFo8E-G5oT_iIdR3nfGIMBKxh_RaV_Es674NnXchhGPTVI2trD76ac9GdIcTpp4xiJja5Vs8q72aLMRhnSAIHQQ7ea5PcMohmcj8O4p6pxKszOYQRdn4CzRPZvK47z-SCTwnK-k0ppgrngOP1Gr1tL80w-LMyAxAlDkdgcR9W_Bhj-15SiC2KQNdXPCud-O9A9uh3UvU5Lnkux-8Mlh0cydYsUFPU79SKhNUcc"
                alt="Profile Small"
                className="w-24 h-24 rounded-2xl object-cover"
              />
              <div>
                <div className="text-xs text-green-400 flex items-center gap-1 mb-1">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                  Available for work
                </div>
                <h3 className="text-2xl font-bold text-white">LEO CARTER</h3>
                <p className="text-gray-400 text-sm">Creative designer and developer based in London, UK.</p>
              </div>
            </div>
            {/* Social Icons Row */}
            <div className="flex gap-4 mb-8">
              <motion.a 
                whileHover={{ y: -3, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#" 
                className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/5 hover:bg-brand-blue transition-colors duration-300"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path>
                </svg>
              </motion.a>
            </div>
            
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 rounded-xl bg-brand-violet text-white font-bold"
            >
              Let's Connect
            </motion.button>
          </div>
          
          {/* Right: Text & Tech Stack */}
          <div className="about-content">
            <h3 className="text-xl font-bold text-white mb-4">Hi! I'm Leo Carter.</h3>
            <p className="text-gray-400 mb-6 leading-relaxed">
              A developer passionate about building high-quality digital experiences. With a focus on clean code, thought-through UI, and scalable systems, I help turn research into products that people love to use.
            </p>
            <p className="text-gray-400 mb-8 leading-relaxed">
              I specialize in web development, cross-platform applications, and UI/UX design. Delivering aesthetic with technical precision is what I strive for with each and every project I tackle.
            </p>
            
            <div className="mb-10">
              <h4 className="text-sm font-semibold text-white uppercase mb-4 tracking-widest">My Tech Stack</h4>
              <div className="flex gap-4">
                {['JS', 'RT', 'PY', 'TS'].map((tech) => (
                  <motion.div 
                    key={tech}
                    whileHover={{ y: -5, rotate: 2, borderColor: '#7c3aed' }}
                    className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center border border-white/10 cursor-default transition-colors duration-300"
                  >
                    {tech}
                  </motion.div>
                ))}
              </div>
            </div>
            
            {/* Mini Experience List */}
            <div>
              <h4 className="text-sm font-semibold text-white uppercase mb-4 tracking-widest">Experience</h4>
              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-white font-medium">Product Designer</span>
                  <span className="text-gray-500">Novum Creative — 2023</span>
                </div>
                <div className="flex justify-between items-center text-sm border-t border-white/5 pt-4">
                  <span className="text-white font-medium">Freelance</span>
                  <span className="text-gray-500">Brightwell Co. — 2021</span>
                </div>
                <div className="flex justify-between items-center text-sm border-t border-white/5 pt-4">
                  <span className="text-white font-medium">Graphic Designer</span>
                  <span className="text-gray-500">Lunar Works — 2020</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
