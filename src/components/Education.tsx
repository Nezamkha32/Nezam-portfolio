"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Education() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%",
      }
    });

    tl.fromTo(".edu-header", 
      { opacity: 0, x: -30 },
      { opacity: 1, x: 0, duration: 0.8, ease: "power3.out" }
    )
    .fromTo(".edu-card",
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power2.out", stagger: 0.3 },
      "-=0.4"
    );
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="py-24 bg-brand-dark overflow-hidden" data-purpose="education-section">
      <div className="max-w-7xl mx-auto px-6">
        <div className="edu-header flex justify-between items-end mb-16">
          <div>
            <h2 className="text-5xl font-bold text-white mb-2 font-ubuntu">Education</h2>
            <p className="text-brand-violet font-semibold uppercase tracking-widest text-sm font-ubuntu">STUDIED AT</p>
          </div>
          <div className="hidden md:flex gap-4">
            <button className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-violet hover:border-brand-violet transition-all duration-300">&larr;</button>
            <button className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-violet hover:border-brand-violet transition-all duration-300">&rarr;</button>
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12">
          {/* Education 1 */}
          <div className="edu-card flex gap-6 group">
            <div className="text-brand-violet font-bold text-xs rotate-180 [writing-mode:vertical-lr] border-r border-brand-violet/30 group-hover:border-brand-violet pr-4 transition-colors duration-300">2014-2017</div>
            <div>
              <h3 className="text-2xl font-bold text-white mb-4 font-ubuntu group-hover:text-brand-violet transition-colors duration-300">National University Bangladesh</h3>
              <p className="text-gray-400 font-ubuntu">Bachelor of Science in Computer Science and Engineering</p>
            </div>
          </div>
          
          {/* Education 2 */}
          <div className="edu-card flex gap-6 group">
            <div className="text-brand-violet font-bold text-xs rotate-180 [writing-mode:vertical-lr] border-r border-brand-violet/30 group-hover:border-brand-violet pr-4 transition-colors duration-300">2022-running</div>
            <div>
              <h3 className="text-2xl font-bold text-white mb-4 font-ubuntu group-hover:text-brand-violet transition-colors duration-300">Institute of Information Technology and Management</h3>
              <p className="text-gray-400 font-ubuntu">Diploma in Computer Science and Technology</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
