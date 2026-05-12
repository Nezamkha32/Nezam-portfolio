"use client";

import { useRef } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline();

    // Left Content Animation
    tl.fromTo(".hero-intro",
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
    )
      .fromTo(".hero-title",
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out" },
        "-=0.5"
      )
      .fromTo(".hero-desc",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
        "-=0.6"
      )
      .fromTo(".hero-buttons",
        { opacity: 0, scale: 0.95 },
        { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.5)" },
        "-=0.4"
      );

    // Right Content Animation
    tl.fromTo(".hero-image",
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 1.2, ease: "power3.out" },
      "-=1.2"
    )
      .fromTo(".hero-stat",
        { opacity: 0, scale: 0, rotation: -10 },
        { opacity: 1, scale: 1, rotation: 0, duration: 0.6, ease: "back.out(1.5)", stagger: 0.15 },
        "-=0.8"
      );

  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="relative pt-32 pb-20 overflow-hidden bg-gradient-hero" data-purpose="hero-section">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 items-center gap-12">
        {/* Left Content */}
        <div className="z-10">
          <p className="hero-intro text-brand-violet font-semibold mb-4 text-lg">Hi, I'm Mohammad Nezam Uddin, </p>
          <h1 className="hero-title text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Building <br /> Digital Experiences.
          </h1>
          <p className="hero-desc text-gray-400 text-lg mb-8 max-w-md">
            I'm a professional web developer who builds modern, responsive, and user-friendly websites using the latest web technologies. With a strong focus on performance and design, I bring your ideas to life.
          </p>
          <div className="hero-buttons flex gap-4">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link href="#contact" className="px-8 py-3 rounded-full btn-gradient text-white font-bold block">
                GET IN CONTACT
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link href="#projects" className="px-8 py-3 rounded-full border border-white/20 text-white font-bold hover:bg-white/5 transition block">
                SEE MY WORK
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Right Content / Image */}
        <div className="relative flex justify-center items-center mt-12 md:mt-0">
          {/* Circular Stats Overlays */}
          <motion.div
            whileHover={{ y: -5, scale: 1.05 }}
            className="hero-stat absolute top-0 right-10 bg-brand-navy/80 p-4 rounded-2xl border border-white/10 backdrop-blur-sm z-20 cursor-default"
          >
            <div className="text-2xl font-bold text-white">100%</div>
            <div className="text-xs text-gray-400 uppercase"> Job Success</div>
          </motion.div>
          <motion.div
            whileHover={{ y: -5, scale: 1.05 }}
            className="hero-stat absolute top-1/4 left-0 bg-brand-navy/80 p-4 rounded-2xl border border-white/10 backdrop-blur-sm z-20 cursor-default"
          >
            <div className="text-2xl font-bold text-white">1000+</div>
            <div className="text-xs text-gray-400 uppercase">Coding Hours</div>
          </motion.div>
          <motion.div
            whileHover={{ y: -5, scale: 1.05 }}
            className="hero-stat absolute bottom-1/4 left-4 bg-brand-navy/80 p-4 rounded-2xl border border-white/10 backdrop-blur-sm z-20 cursor-default"
          >
            <div className="text-2xl font-bold text-white">10-15+</div>
            <div className="text-xs text-gray-400 uppercase">Projects Completed</div>
          </motion.div>
          <motion.div
            whileHover={{ y: -5, scale: 1.05 }}
            className="hero-stat absolute bottom-0 right-10 bg-brand-navy/80 p-4 rounded-2xl border border-white/10 backdrop-blur-sm z-20 cursor-default"
          >
            <div className="text-2xl font-bold text-white">1+</div>
            <div className="text-xs text-gray-400 uppercase">Years of Experience</div>
          </motion.div>

          {/* Profile Image Placeholder */}
          <div className="hero-image w-80 h-80 md:w-[450px] md:h-[450px] rounded-full overflow-hidden border-8 border-white/5 bg-gray-800 relative z-10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_Q6sJPOZy5_QuK7Jud4Nh1fS1fgdKfZIAqsJAOZFo8E-G5oT_iIdR3nfGIMBKxh_RaV_Es674NnXchhGPTVI2trD76ac9GdIcTpp4xiJja5Vs8q72aLMRhnSAIHQQ7ea5PcMohmcj8O4p6pxKszOYQRdn4CzRPZvK47z-SCTwnK-k0ppgrngOP1Gr1tL80w-LMyAxAlDkdgcR9W_Bhj-15SiC2KQNdXPCud-O9A9uh3UvU5Lnkux-8Mlh0cydYsUFPU79SKhNUcc"
              alt=" Mohammad Nezam Uddin Profile"
              className="w-full h-full object-cover hover:scale-105 transition duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
