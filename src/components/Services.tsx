export default function Services() {
  return (
    <section className="py-24 bg-brand-navy" data-purpose="services-section" id="services">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Services</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">I build modern products that are scalable and user-friendly.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Service 1 */}
          <div className="card-border p-8 rounded-3xl text-center group hover:bg-brand-blue/5 transition">
            <div className="w-20 h-20 mx-auto mb-8 bg-violet-500/10 rounded-full flex items-center justify-center text-brand-violet group-hover:scale-110 transition">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"></path>
              </svg>
            </div >
            <h3 className="text-xl font-bold text-white mb-4">Frontend Development</h3>
            <p className="text-gray-400 text-sm">Building visually appealing, responsive and user-friendly web interfaces using modern frontend technologies</p>
          </div>

          {/* Service 2 */}
          <div className="card-border p-8 rounded-3xl text-center group hover:bg-brand-blue/5 transition">
            <div className="w-20 h-20 mx-auto mb-8 bg-violet-500/10 rounded-full flex items-center justify-center text-brand-violet group-hover:scale-110 transition">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"></path>
              </svg>
            </div>
            <h3 className="text-xl font-bold text-white mb-4">Web Development</h3>
            <p className="text-gray-400 text-sm">Designing and developing responsive, user-friendly websites with a focus on performance and aesthetics</p>
          </div>

          {/* Service 3 */}
          <div className="card-border p-8 rounded-3xl text-center group hover:bg-brand-blue/5 transition">
            <div className="w-20 h-20 mx-auto mb-8 bg-violet-500/10 rounded-full flex items-center justify-center text-brand-violet group-hover:scale-110 transition">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"></path>
              </svg>
            </div>
            <h3 className="text-xl font-bold text-white mb-4">UI/UX Design</h3>
            <p className="text-gray-400 text-sm">Creating visually appealing, user-focused interfaces that blend aesthetics with functionality.</p>
          </div>
        </div>

        {/* Horizontal Stats Bar */}
        <div className="mt-20 py-10 border-y border-white/5 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold text-white mb-1">1+</div>
            <div className="text-xs text-gray-500 uppercase tracking-widest">Year of Experience</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-white mb-1">10+</div>
            <div className="text-xs text-gray-500 uppercase tracking-widest">Projects Completed</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-white mb-1">5+</div>
            <div className="text-xs text-gray-500 uppercase tracking-widest">Happy Clients</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-white mb-1">1000+</div>
            <div className="text-xs text-gray-500 uppercase tracking-widest">Coding Hours</div>
          </div>
        </div>
      </div>
    </section>
  );
}
