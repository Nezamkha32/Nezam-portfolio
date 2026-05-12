import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="pt-24 pb-10 bg-brand-dark border-t border-white/5" data-purpose="footer">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <div className="text-8xl md:text-[10rem] font-bold text-white/5 mb-12 select-none">MOHAMMAD NEZAM UDDIN </div>
        <div className="flex justify-center gap-8 mb-12 text-sm font-semibold tracking-widest text-gray-400">
          <Link href="#" className="hover:text-white transition">HOME</Link>
          <Link href="#about" className="hover:text-white transition">ABOUT</Link>
          <Link href="#projects" className="hover:text-white transition">PROJECTS</Link>
          <Link href="#services" className="hover:text-white transition">SERVICES</Link>
          <Link href="#contact" className="hover:text-white transition">CONTACT</Link>
        </div>
        <div className="flex justify-center gap-6 mb-16">
          <a href="#" className="text-gray-500 hover:text-white transition">Linkedin</a>
          <a href="#" className="text-gray-500 hover:text-white transition">Facebook</a>
          <a href="#" className="text-gray-500 hover:text-white transition">X</a>
          <a href="#" className="text-gray-500 hover:text-white transition">Github</a>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-600 gap-4">
          <p>&copy; 2026 Mohammad Nezam Uddin. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookies Policy</a>
            <a href="#">License Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
