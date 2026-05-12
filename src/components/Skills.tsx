"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Skills() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%",
      }
    });

    tl.fromTo(".skills-header > *", 
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.2 }
    )
    .fromTo(".skill-card",
      { opacity: 0, scale: 0.9, y: 30 },
      { opacity: 1, scale: 1, y: 0, duration: 0.6, ease: "back.out(1.7)", stagger: 0.1 },
      "-=0.4"
    )
    .fromTo(".skill-ticker span",
      { opacity: 0, y: 10 },
      { opacity: 0.4, y: 0, duration: 0.5, stagger: 0.05, ease: "power2.out" },
      "-=0.2"
    );
  }, { scope: containerRef });

  const skills = [
    { name: "Tailwind CSS", icon: "TW", color: "blue", desc: "Creating responsive, modern, and sleek layouts quickly using utility-first styling." },
    { name: "JavaScript", icon: "JS", color: "yellow", desc: "Writing efficient, modern, and optimized code for both frontend and backend logic." },
    { name: "React", icon: "RT", color: "violet", desc: "Building fast, interactive and component-based UIs with robust state management." },
    { name: "Node.js", icon: "NJ", color: "green", desc: "Developing scalable backend logic and high-performance server-side applications." },
    { name: "MongoDB", icon: "MG", color: "green-700", desc: "Managing NoSQL databases with flexible schemas for high-performance data storage." },
    { name: "HTML", icon: "H5", color: "pink", desc: "Creating clean, well-structured page layouts with semantic markup for better accessibility." }
  ];

  const ticker = ["NEXT.js", "Tailwind", "JavaScript", "React", "Node.js", "Figma", "Git", "MySQL"];

  return (
    <section ref={containerRef} className="py-24 bg-brand-navy overflow-hidden" data-purpose="skills-grid">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <div className="skills-header mb-16">
          <h2 className="text-4xl font-bold text-white mb-4 font-ubuntu">Skills & Technologies</h2>
          <p className="text-gray-400 max-w-2xl mx-auto font-ubuntu">I work with modern tools and technologies to build fast, scalable and user-friendly web applications.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <motion.div 
              key={index}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="skill-card card-border p-10 rounded-2xl transition-all duration-300 hover:border-brand-violet/50"
            >
              <div className={`w-16 h-16 mx-auto mb-6 flex items-center justify-center bg-${skill.color}-500/10 rounded-xl text-${skill.color === 'violet' ? 'brand-violet' : skill.color === 'pink' ? 'brand-pink' : skill.color + '-500'}`}>
                {skill.icon === "TW" ? (
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                  </svg>
                ) : skill.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3 font-ubuntu">{skill.name}</h3>
              <p className="text-gray-400 text-sm font-ubuntu">{skill.desc}</p>
            </motion.div>
          ))}
        </div>
        
        <div className="skill-ticker mt-24 pt-10 border-t border-white/5 flex flex-wrap justify-center items-center gap-12 grayscale">
          {ticker.map((item, index) => (
            <span key={index} className="text-2xl font-bold font-ubuntu">{item}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
