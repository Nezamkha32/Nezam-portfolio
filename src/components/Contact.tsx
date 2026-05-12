"use client";

export default function Contact() {
  return (
    <section className="py-24 bg-brand-navy" data-purpose="contact-section" id="contact">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Contact Me</h2>
          <p className="text-gray-400"> Have a project in mind? Let's connect and discuss how<br />I can help bring your ideas to life.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {/* Contact Details */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-6">Get in touch today</h3>
            <p className="text-gray-400 mb-10">I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.</p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-brand-violet">@</div>
                <p className="text-gray-300">[EMAIL_ADDRESS]</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-brand-violet">#</div>
                <p className="text-gray-300">01886914636</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-brand-violet">L</div>
                <p className="text-gray-300">Chattogram, Bangladesh</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="md:col-span-2">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Name</label>
                  <input className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-blue text-white" placeholder="Mohammad Nezam Uddin" type="text" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Email</label>
                  <input className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-blue text-white" placeholder="[EMAIL_ADDRESS]" type="email" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Phone</label>
                  <input className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-blue text-white" placeholder="+8801886914636" type="text" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Company</label>
                  <input className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-blue text-white" placeholder="Google" type="text" />
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Message</label>
                <textarea className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-blue text-white" placeholder="Please type your message here..." rows={4}></textarea>
              </div>
              <button className="w-full py-4 rounded-xl bg-brand-violet text-white font-bold hover:opacity-90 transition" type="submit">GET IN TOUCH</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
