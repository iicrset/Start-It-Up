import { ArrowRight, Phone } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero.tsx';
import { About } from './components/About.tsx';
import { Features } from './components/Features.tsx';
import { Mentors } from './components/Mentors.tsx';
import { FAQ } from './components/FAQ.tsx';
import iic from './Assets/iic.png';
import rset_innovation from './Assets/rset_innovation.png';
import rset from './Assets/rset.png';
import orbiit from './Assets/ORBIIT (2).png';
import gridPattern from './Assets/Wavy_Grid.png'; 
import footerGrid from './Assets/footer_grid.png';
import { Sponsers } from './components/Sponsers.jsx';

function App() {
  return (
    <div className="min-h-screen bg-white relative">
      {/* Texture Overlay */}
      <div 
        className="absolute inset-0 z-[1] pointer-events-none opacity-25 bg-repeat"
        style={{ backgroundImage: `url(${gridPattern})`, backgroundSize: '700px' }}
      />
      <Navbar />
      <Hero />
      <About />
      <Features />
      
      {/* Timeline Section */}
   {/* Timeline Section */}
{/* Program Timeline Section */}
<section className="relative overflow-hidden px-4 py-24 bg-gradient-to-b from-[#041e42] via-[#0b3d91] to-[#1552b8] text-white">
  {/* Subtle texture or overlay glow */}
  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.05),transparent_70%)] pointer-events-none"></div>

  <div className="relative z-10 mx-auto max-w-6xl text-center">
<h2 className="mb-16 text-4xl md:text-5xl font-extrabold tracking-wide text-[#FFD700] drop-shadow-[0_3px_10px_rgba(255,215,0,0.4)]">
  Program Timeline
</h2>


    {/* Phase Boxes Grid */}
    <div className="grid gap-10 md:grid-cols-3">
      {[
        {
          phase: "Phase 1",
          title: "BUILD",
          desc: "Finding a big problem, customer discovery, product basics, team and idea refinement.",
        },
        {
          phase: "Phase 2",
          title: "VALIDATE",
          desc: "User testing, MVP development, business model, marketing and early traction.",
        },
        {
          phase: "Phase 3",
          title: "SCALE",
          desc: "Go-to-market, fundraising, investor readiness, pitch coaching.",
        },
      ].map((item, index) => (
        <div
          key={index}
          className="rounded-2xl bg-white/95 backdrop-blur-md p-8 shadow-[0_8px_40px_rgba(0,0,0,0.25)] border border-white/20 transform transition-all hover:-translate-y-2 hover:shadow-[0_12px_50px_rgba(255,255,255,0.15)]"
        >
          <h3 className="mb-3 text-2xl font-bold text-[#0b3d91]">{item.phase}</h3>
          <h4 className="mb-3 text-xl font-semibold text-gray-900">{item.title}</h4>
          <p className="text-gray-700 leading-relaxed">{item.desc}</p>
        </div>
      ))}
    </div>

    {/* Demo Day */}
    <div className="mx-auto mt-20 max-w-4xl rounded-2xl border-t border-white/20 pt-12">
      <h3 className="mb-6 text-4xl md:text-6xl font-extrabold tracking-wide text-[#FFD700] drop-shadow-[0_3px_10px_rgba(255,215,0,0.4)]">
        Demo Day
      </h3>
      <p className="text-xl md:text-3xl leading-relaxed text-white/95">
        Showcase your startup to investors and industry leaders at the final demo day event.
      </p>
    </div>
  </div> 
</section>  

      <Mentors />
      <Sponsers />
      <FAQ />

      {/* CTA Section */}
      <section className="relative overflow-hidden z-10 bg-[#213a61] px-4 py-20 text-white" id="apply">
        <div
          className="absolute inset-0 pointer-events-none opacity-60 bg-repeat"
          style={{ backgroundImage: `url(${footerGrid})`, backgroundSize: '720px' }}
        />
        <div className="relative mx-auto max-w-3xl text-center">
          <h2 className="mb-6 text-3xl font-bold md:text-4xl">
            Ready to Start Your Journey?
          </h2>
          <p className="mb-8 text-lg text-gray-300">
            Join our next cohort and transform your idea into a successful startup
          </p>
          <a
            href="https://konfhub.com/start-it-up-edition-iii"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-lg bg-primary px-8 py-4 text-lg font-semibold text-white transition hover:bg-primary/90"
          >
            Apply Now <ArrowRight className="ml-2 h-5 w-5" />
          </a>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative overflow-hidden z-10 border-y border-white/10 bg-[#0b3d91] px-4 py-20 text-white">
        <div
          className="absolute inset-0 pointer-events-none opacity-60 bg-repeat"
          style={{ backgroundImage: `url(${footerGrid})`, backgroundSize: '720px' }}
        />
        <div className="relative mx-auto max-w-4xl text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">Contact Us</h2>
          <p className="mb-12 text-lg text-gray-300">
            Have questions about Start-It-Up Edition III? Reach out to our coordinators.
          </p>
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-8 backdrop-blur-sm">
              <h3 className="mb-5 text-2xl font-semibold">Nandana P</h3>
              <a
                href="tel:+917510744610"
                className="inline-flex items-center justify-center gap-3 text-2xl font-semibold text-white transition hover:text-[#f0c75e]"
              >
                <Phone className="h-6 w-6 text-[#f0c75e]" />
                7510744610
              </a>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/10 p-8 backdrop-blur-sm">
              <h3 className="mb-5 text-2xl font-semibold">Utsav Kumar Thakur</h3>
              <a
                href="tel:+918369721663"
                className="inline-flex items-center justify-center gap-3 text-2xl font-semibold text-white transition hover:text-[#f0c75e]"
              >
                <Phone className="h-6 w-6 text-[#f0c75e]" />
                8369721663
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="footer" className="relative overflow-hidden z-10 bg-[#213a61] px-4 py-8 text-gray-400">
        <div
          className="absolute inset-0 pointer-events-none opacity-60 bg-repeat"
          style={{ backgroundImage: `url(${footerGrid})`, backgroundSize: '720px' }}
        />
        <div className="relative container mx-auto max-w-6xl">
          <div className="flex flex-col gap-8">
            {/* Bottom row with centered images */}
            <div className="flex flex-wrap items-center justify-center gap-8 rounded-2xl bg-[#e8f0fb] px-8 py-5 shadow-lg shadow-black/20 sm:justify-evenly">
              <img src={iic} alt="IIC Logo" className="h-16 sm:h-20 object-contain" />
              <img src={rset_innovation} alt="RSET Innovation Logo" className="h-14 sm:h-16 object-contain" />
              <img src={rset} alt="Footer Logo" className="h-14 sm:h-16 object-contain" />
              <img src={orbiit} alt="Rajagiri ORBIIT Logo" className="h-10 sm:h-12 object-contain" />
            </div>
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
              <p className="text-sm cursor-pointer text-center">
                © 2026 StartItUp. All rights reserved.
              </p>
              <div className="flex gap-6 mt-4">
                <a href="#contact" className="hover:text-white cursor-pointer">Contact</a>
                <a className="hover:text-white cursor-pointer">Privacy</a>
                <a className="hover:text-white cursor-pointer">Terms</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
