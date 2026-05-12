import Link from 'next/link';

export default function CTA() {
  return (
    <section className="py-20 bg-brand-dark" data-purpose="final-cta">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-gradient-to-r from-brand-blue/20 to-brand-navy rounded-[3rem] p-12 border border-white/10 relative overflow-hidden">
          <div className="relative z-10 md:w-1/2">
            <h2 className="text-4xl font-bold text-white mb-6">Let's create something <br />  <span className="text-brand-violet">awesome.</span></h2>
            <p className="text-gray-400 mb-8">Let's create your next big project together.</p>
            <Link href="#contact" className="inline-block px-8 py-3 rounded-full bg-brand-violet text-white font-bold hover:scale-105 transition">
              Contact Me
            </Link>
          </div>
          {/* Decorative Circle Backdrop */}
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-brand-blue/10 rounded-full blur-3xl"></div>
        </div>
      </div>
    </section>
  );
}
