import Link from 'next/link';

export default function Header() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-brand-dark/80 backdrop-blur-md border-b border-white/5" data-purpose="main-nav">
      <div className="mx-auto px-6 h-20 flex items-center justify-between max-w-7xl">
        <div className="text-xl font-bold tracking-tighter font-family-[Ubuntu]">Mohammad Nezam Uddin</div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-gray-400">
          <Link href="#projects" data-purpose="projects-link" className="hover:text-white transition font-family-[Ubuntu]">PROJECTS</Link>
          <Link href="#services" data-purpose="services-link" className="hover:text-white transition font-family-[Ubuntu]">SERVICES</Link>
          <Link href="#about" data-purpose="about-link" className="hover:text-white transition font-family-[Ubuntu]">ABOUT</Link>
          <Link href="#contact" data-purpose="contact-link" className="hover:text-white transition font-family-[Ubuntu]">CONTACT</Link>
        </div>
        <Link href="#contact" className="px-6 py-2 rounded-full bg-brand-violet text-white text-sm font-semibold hover:bg-violet-600 transition font-family-[Ubuntu]">
          HIRE ME
        </Link>
      </div>
    </nav>
  );
}
