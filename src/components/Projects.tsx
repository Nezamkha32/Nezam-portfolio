"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Projects() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%",
      }
    });

    tl.fromTo(".projects-header > *", 
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.2 }
    )
    .fromTo(".project-item",
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power2.out", stagger: 0.3 },
      "-=0.4"
    );
  }, { scope: containerRef });

  const projects = [
    {
      type: "SaaS Landing Page",
      title: "Elevate Your Business with CloudPeak",
      desc: "Modern platform designed for efficient and scalable cloud setups.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDN8YgKFxIJH6wnNzDU4yg5MIdIHN1npC1Jwh9ckBJRPswpmyeKQB2DnYTjRP5Zm5h7xEeyYAh-zp8HkmkMZ2JwfZDXovzKoG5AhLdh9sU92Kol_kLoV0wx-C30NnSPiE-W_GxEQ78fXIPuDOH_t-fgyTANv6cxqcr3Dhl7mLLO-k2KmSy0qWhAuswfEHS7y0QR8ySh7h2Zj9AxCKbBQeU-7CcnEwE2XyBOP1kxQuCj6_TGQpjSVDbri3mhCCVNbsiEpD4tGZJxzSU",
      overlayColor: "brand-blue"
    },
    {
      type: "Web Application",
      title: "Marketing & Data Analytics Dashboard",
      desc: "Complex data visualization with real-time updates and intuitive UI.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB2tdyLMid3ik_Az3UFW2byjpCvc5flWu3-SD6vcG1yxoArn-5B4iT4UXdUfXNkSKZLySz2XybjxTvsB0G-Xxz5xnd22eav3_rIpVCMwGYFgqhBUBcN0zy_TiztyxW3IzTuT4Nc8ISkjY1m_GyqXwIIh6M-RYjceuTY7jO-zfC7D_jwdgN9qB48ll81aqKHi3elzBTK7WlhBNJmT349dghZp5Hu4pLP3iMhh0BZ59P0S7auNvYaOzXvvPwmICwzWBdjLj5ePI0rmcY",
      overlayColor: "brand-pink"
    },
    {
      type: "E-commerce",
      title: "Magna: Premium Tech Commerce",
      desc: "High-conversion shopfront built with headless architecture.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAYBEQLBhnCXeN84eg8eR9ukKBZQG1dWKh7rE_HvSVmf_h6XSxhWDe5ZnD14VPuc8Ym666kJwPwPQfre2AU5qQNg6wNmcfbC6ypwbVLjBjmSXIhJJBeziWqwQuMWWboDHJoWYrGvVlV_SKvcLFeG7FRfnErrjjbn-cKyeCeKeFaaCtUt6gSssriNz1gp2LIi9EEyh4b1X5q030eQmxjd7gcldOS8K99uTfEMNg4m3T5weQ03f7tFq2QcmXJHiShrRSYP1DABn5jE9E",
      overlayColor: "brand-violet"
    },
    {
      type: "Creative Portfolio",
      title: "Personal Brand Visual Identity",
      desc: "Conceptual design and brand system for creative studios.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC0IBZH7wUsOEejb5iVq7cadYdO8ywo9GoLio-qXUF4R4X4QM-PW6ip-7JAKEnxGoDJXtOr_E8egp886k1_vdG7S9qIpiQLYfpFbyW8x2s4XLiNwUMnUXIjWzMUxSq48SSE69Dsg1baF_3JGLzxQ9Fxq9fT-mc6hqznwXC3dzHtd8cuTfRLaAtI0YtveONXZ9_1BASD5GMTpLTnhns9ua3gmOAqBMyhzSUPJ3bcU3l7Fu8qEt4rtfMA-uMWLwtUsHQrn0ACATomjcs",
      overlayColor: "brand-blue"
    }
  ];

  return (
    <section ref={containerRef} className="py-24 bg-brand-dark overflow-hidden" data-purpose="recent-projects" id="projects">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <div className="projects-header mb-16">
          <h2 className="text-4xl font-bold text-white mb-4 font-ubuntu">Recent Projects</h2>
          <p className="text-gray-400 max-w-2xl mx-auto font-ubuntu">A curated mix of projects—modern, fast, and future-ready—blending design, code, and creativity.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <div key={index} className="project-item group text-left">
              <div className="aspect-video bg-gray-800 rounded-3xl overflow-hidden mb-6 card-border relative cursor-pointer">
                <div className={`absolute inset-0 flex items-center justify-center bg-${project.overlayColor}/80 opacity-0 group-hover:opacity-100 transition-all duration-500 z-10 backdrop-blur-sm`}>
                  <span className="text-white font-bold px-6 py-2 border-2 border-white rounded-full scale-90 group-hover:scale-100 transition-transform duration-500">VIEW CASE STUDY</span>
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <span className="text-brand-violet text-sm font-semibold uppercase tracking-widest font-ubuntu">{project.type}</span>
              <h3 className="text-2xl font-bold text-white mt-2 mb-3 font-ubuntu group-hover:text-brand-violet transition-colors duration-300">{project.title}</h3>
              <p className="text-gray-400 text-sm font-ubuntu">{project.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
