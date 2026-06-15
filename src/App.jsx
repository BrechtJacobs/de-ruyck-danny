import React from 'react';

const ScissorsSVG = ({ size = 32, opacity = 1 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" style={{ opacity }} xmlns="http://www.w3.org/2000/svg">
    <line x1="4" y1="28" x2="28" y2="4" stroke="#B8860B" strokeWidth="1.5" strokeLinecap="round"/>
    <line x1="4" y1="4" x2="28" y2="28" stroke="#B8860B" strokeWidth="1.5" strokeLinecap="round"/>
    <circle cx="6" cy="26" r="3" stroke="#B8860B" strokeWidth="1.5" fill="none"/>
    <circle cx="6" cy="6" r="3" stroke="#B8860B" strokeWidth="1.5" fill="none"/>
    <circle cx="26" cy="16" r="2" stroke="#B8860B" strokeWidth="1.5" fill="none"/>
  </svg>
);

const Ornament = () => (
  <div className="flex items-center justify-center gap-3 my-4 text-[#B8860B] text-sm tracking-widest select-none">
    <span>•</span><span>—</span><span>•</span><span>—</span><span>•</span>
  </div>
);

export default function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [form, setForm] = React.useState({ name: '', phone: '', bericht: '' });

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [{ label: 'Over ons', href: '#about' }, { label: 'Diensten', href: '#services' }, { label: 'Contact', href: '#contact' }];
  const services = [
    { name: 'Haarknip', desc: 'Een strakke, persoonlijke knip afgestemd op jouw stijl en gezichtsvorm.' },
    { name: 'Haarstyling', desc: 'Finishing en styling voor dagelijks gebruik of een speciale gelegenheid.' },
    { name: 'Herrenkapper', desc: 'De klassieke herenkapper – vakmanschap en een goed gesprek inbegrepen.' },
    { name: 'Dameskap', desc: 'Knippen, stylen en verzorgen – ook voor dames bent u van harte welkom.' },
    { name: 'Baard trimmen', desc: 'Precies bijgewerkt voor een verzorgde, authentieke look.' },
    { name: 'Haarbehandeling', desc: 'Voedende behandelingen voor gezond, stralend haar van binnenuit.' },
  ];

  return (
    <div className="bg-[#F7F4F0] text-[#1A1614]" style={{ fontFamily: "'Inter', sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,400;1,700&family=Inter:wght@300;400;500&display=swap" rel="stylesheet" />

      {/* NAV */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#F7F4F0] shadow-md' : 'bg-transparent'}`}>
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="text-[#2C2420] text-xl" style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic' }}>Danny ✂</a>
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(l => <a key={l.href} href={l.href} className="text-[#2C2420] font-medium text-sm hover:text-[#B8860B] transition-colors duration-200">{l.label}</a>)}
            <a href="#contact" className="inline-flex items-center gap-2 bg-[#B8860B] text-white font-medium text-sm tracking-wide uppercase px-7 py-3 rounded-full hover:bg-[#9A7009] transition-all duration-300 shadow-md">Afspraak maken</a>
          </div>
          <button className="md:hidden flex flex-col gap-1.5 p-2" onClick={() => setMenuOpen(!menuOpen)}>
            <span className={`block w-6 h-0.5 bg-[#2C2420] transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}/>
            <span className={`block w-6 h-0.5 bg-[#2C2420] transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`}/>
            <span className={`block w-6 h-0.5 bg-[#2C2420] transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}/>
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden fixed inset-0 bg-[#F7F4F0] z-40 flex flex-col items-center justify-center gap-10">
            {navLinks.map(l => <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)} className="text-[#2C2420] text-2xl" style={{ fontFamily: "'Playfair Display', serif" }}>{l.label}</a>)}
            <a href="#contact" onClick={() => setMenuOpen(false)} className="inline-flex items-center gap-2 bg-[#B8860B] text-white font-medium text-sm tracking-wide uppercase px-7 py-4 rounded-full">Afspraak maken</a>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section id="hero" className="relative min-h-screen flex items-center py-32 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1920&q=85" alt="Kapper Danny" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto w-full">
          <div className="max-w-xl">
            <h1 className="text-white font-bold leading-tight mb-6" style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: 'clamp(42px, 6vw, 68px)' }}>
              Jouw kapper in het hart van <span className="text-[#B8860B]">Oostende</span>
            </h1>
            <Ornament />
            <p className="text-white/80 text-lg font-light mb-10 leading-relaxed">Bij Danny ✂ op de Maria Theresiastraat ben je geen klant — je bent een vertrouwd gezicht.</p>
            <div className="flex flex-wrap gap-4">
              <a href="#contact" className="inline-flex items-center gap-2 bg-[#B8860B] text-white font-medium text-sm tracking-wide uppercase px-7 py-4 rounded-full hover:bg-[#9A7009] transition-all duration-300 shadow-md hover:shadow-lg">Maak een afspraak</a>
              <a href="#services" className="inline-flex items-center gap-2 border border-white text-white font-medium text-sm tracking-wide uppercase px-7 py-4 rounded-full hover:bg-white hover:text-[#2C2420] transition-all duration-300">Bekijk onze diensten</a>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-white/50 text-xs tracking-widest">
          <span>SCROLL</span>
          <span className="animate-bounce text-lg">↓</span>
        </div>
      </section>

      {/* TRUST BAR */}
      <div className="bg-[#2C2420] text-white py-4 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm font-medium text-center">
          <span><span className="text-[#B8860B] mr-2">✂</span>Heren & Dames welkom</span>
          <span><span className="text-[#B8860B] mr-2">📍</span>Maria Theresiastraat 42, Oostende</span>
          <span><span className="text-[#B8860B] mr-2">📞</span>Direct bereikbaar voor afspraken</span>
        </div>
      </div>

      {/* ABOUT */}
      <section id="about" className="py-32 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="rounded-2xl overflow-hidden h-[520px]">
              <img src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=85" alt="Kapsalon Danny" className="object-cover w-full h-full" />
            </div>
            <div className="absolute bottom-6 left-6 bg-white rounded-2xl p-4 shadow-lg border border-[#F0EBE3]">
              <p className="text-[#B8860B] font-medium text-sm">📍 Oostende sinds 2008</p>
            </div>
          </div>
          <div>
            <p className="text-[#B8860B] font-medium text-xs tracking-[0.15em] uppercase mb-3">Over ons</p>
            <h2 className="text-[#2C2420] text-4xl font-semibold leading-snug mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Een vaste stek op de Maria Theresiastraat</h2>
            <Ornament />
            <p className="text-[#7A6E68] font-light leading-relaxed mb-4">Danny ✂ is meer dan een kapper — het is een vertrouwde plek waar Oostendenaars al jaren binnenstappen voor meer dan een knip. Hier neem je even de tijd voor jezelf, in een warme en vertrouwde sfeer.</p>
            <p className="text-[#7A6E68] font-light leading-relaxed mb-6">Of je nu komt voor een klassieke herrenkap, een frisse dameskap, of gewoon voor een baard trimmen — je wordt altijd persoonlijk geholpen door Danny zelf.</p>
            <blockquote className="border-l-4 border-[#B8860B] pl-5 mb-6">
              <p className="text-[#2C2420] italic text-lg leading-relaxed" style={{ fontFamily: "'Playfair Display', serif" }}>"Ik wil dat iedereen hier buiten stapt met een glimlach — niet alleen door de knip, maar door het gevoel erbij."</p>
              <cite className="text-[#7A6E68] text-sm mt-2 block not-italic">— Danny, kapper & eigenaar</cite>
            </blockquote>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-[#B8860B] font-medium text-xs tracking-[0.15em] uppercase mb-3">Wat we doen</p>
            <h2 className="text-[#2C2420] text-4xl font-semibold" style={{ fontFamily: "'Playfair Display', serif" }}>Onze diensten</h2>
            <Ornament />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map(s => (
              <div key={s.name} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300 border border-[#F0EBE3]">
                <div className="mb-4"><ScissorsSVG size={28} /></div>
                <h3 className="text-[#2C2420] font-semibold text-sm tracking-[0.08em] uppercase mb-3">{s.name}</h3>
                <p className="text-[#7A6E68] font-light text-sm leading-relaxed mb-4">{s.desc}</p>
                <a href="#contact" className="text-[#B8860B] text-sm font-medium hover:underline">Meer info →</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#B8860B] font-medium text-xs tracking-[0.15em] uppercase mb-3">Hoe het werkt</p>
          <h2 className="text-[#2C2420] text-4xl font-semibold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Zo simpel is het</h2>
          <Ornament />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-12 mb-12">
            {[['Kies je dienst', 'Van haarknip tot baard — kies wat bij je past.'], ['Maak een afspraak', 'Bel ons op 0477 58 35 13 of stuur een berichtje.'], ['Loop er beter uit', 'Dan je binnenkwam — gegarandeerd.']].map(([title, desc], i) => (
              <div key={i} className="relative flex flex-col items-center text-center">
                <span className="absolute -top-4 text-8xl font-bold text-[#2C2420]/5 select-none" style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic' }}>{i + 1}</span>
                <div className="relative z-10">
                  <div className="w-10 h-10 rounded-full bg-[#B8860B] text-white flex items-center justify-center font-bold mb-4 mx-auto">{i + 1}</div>
                  <h3 className="text-[#2C2420] font-semibold text-sm tracking-[0.08em] uppercase mb-2">{title}</h3>
                  <p className="text-[#7A6E68] font-light text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
          <a href="#contact" className="inline-flex items-center gap-2 bg-[#B8860B] text-white font-medium text-sm tracking-wide uppercase px-7 py-4 rounded-full hover:bg-[#9A7009] transition-all duration-300 shadow-md hover:shadow-lg">Maak een afspraak</a>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 px-6 bg-[#F0EBE3]">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-[#B8860B] font-medium text-xs tracking-[0.15em] uppercase mb-3">Recensies</p>
          <h2 className="text-[#2C2420] text-4xl font-semibold mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Wat klanten zeggen</h2>
          <Ornament />
          <p className="text-[#7A6E68] italic text-sm mb-10">Wees een van de eersten om een review achter te laten.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map(n => (
              <div key={n} className="bg-white rounded-2xl p-8 shadow-sm border border-[#F0EBE3] flex flex-col items-start text-left">
                <div className="flex gap-1 mb-4">{[...Array(5)].map((_, i) => <span key={i} className="text-[#B8860B]">★</span>)}</div>
                <p className="text-[#7A6E68] italic font-light text-sm leading-relaxed mb-6 flex-1" style={{ fontFamily: "'Playfair Display', serif" }}>"Deel jouw ervaring bij Danny ✂ en help anderen de weg vinden naar dit fijne kapsalon."</p>
                <a href="https://g.page/r/write-a-review" target="_blank" rel="noopener noreferrer" className="text-[#B8860B] text-sm font-medium hover:underline">Google recensie schrijven →</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
          <div>
            <p className="text-[#B8860B] font-medium text-xs tracking-[0.15em] uppercase mb-3">Contact</p>
            <h2 className="text-[#2C2420] text-4xl font-semibold mb-4" style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic' }}>Kom langs of neem contact op</h2>
            <Ornament />
            <div className="space-y-5 mt-6 text-sm text-[#1A1614]">
              <p><span className="text-[#B8860B] mr-2">📍</span><a href="https://maps.google.com/?q=Maria+Theresiastraat+42+Oostende" target="_blank" rel="noopener noreferrer" className="hover:text-[#B8860B] transition-colors">Maria Theresiastraat 42, 8400 Oostende</a></p>
              <p><span className="text-[#B8860B] mr-2">📞</span><a href="tel:0477583513" className="hover:text-[#B8860B] transition-colors">0477 58 35 13</a></p>
              <div className="bg-white rounded-2xl p-6 border border-[#F0EBE3] mt-4">
                <p className="font-semibold text-xs tracking-[0.08em] uppercase text-[#2C2420] mb-3">Openingsuren</p>
                {[['Maandag', 'Gesloten'], ['Di — Vr', '9:00 – 18:30'], ['Zaterdag', '9:00 – 17:00'], ['Zondag', 'Gesloten']].map(([day, hrs]) => (
                  <div key={day} className="flex justify-between py-1.5 border-b border-[#F0EBE3] last:border-0 text-sm">
                    <span className="text-[#7A6E68]">{day}</span><span className="font-medium">{hrs}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div>
            <form className="space-y-4" onSubmit={e => e.preventDefault()}>
              <div>
                <label className="block text-xs font-medium tracking-wide uppercase text-[#7A6E68] mb-1.5">Naam</label>
                <input className="w-full rounded-lg border border-[#D4C9BE] bg-[#F7F4F0] px-4 py-3 text-[#1A1614] placeholder-[#7A6E68] focus:outline-none focus:ring-2 focus:ring-[#B8860B] focus:border-transparent transition-all duration-200" placeholder="Jouw naam" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
              </div>
              <div>
                <label className="block text-xs font-medium tracking-wide uppercase text-[#7A6E68] mb-1.5">Telefoon</label>
                <input className="w-full rounded-lg border border-[#D4C9BE] bg-[#F7F4F0] px-4 py-3 text-[#1A1614] placeholder-[#7A6E68] focus:outline-none focus:ring-2 focus:ring-[#B8860B] focus:border-transparent transition-all duration-200" placeholder="0477 00 00 00" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
              </div>
              <div>
                <label className="block text-xs font-medium tracking-wide uppercase text-[#7A6E68] mb-1.5">Bericht</label>
                <textarea rows={4} className="w-full rounded-lg border border-[#D4C9BE] bg-[#F7F4F0] px-4 py-3 text-[#1A1614] placeholder-[#7A6E68] focus:outline-none focus:ring-2 focus:ring-[#B8860B] focus:border-transparent transition-all duration-200 resize-none" placeholder="Waarmee kan Danny je helpen?" value={form.bericht} onChange={e => setForm({ ...form, bericht: e.target.value })} />
              </div>
              <button type="submit" className="inline-flex items-center gap-2 bg-[#B8860B] text-white font-medium text-sm tracking-wide uppercase px-7 py-4 rounded-full hover:bg-[#9A7009] transition-all duration-300 shadow-md hover:shadow-lg w-full justify-center">Stuur een bericht</button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#2C2420] text-white">
        <div className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <p className="text-2xl mb-3" style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic' }}>Danny ✂</p>
            <p className="text-white/50 font-light text-sm leading-relaxed">Een vertrouwde plek in het hart van Oostende, waar je altijd welkom bent.</p>
          </div>
          <div className="flex flex-col gap-3">
            {navLinks.map(l => <a key={l.href} href={l.href} className="text-[#7A6E68] hover:text-white text-sm transition-colors duration-200">{l.label}</a>)}
          </div>
          <div className="flex flex-col gap-3 text-sm">
            <p className="text-[#7A6E68]">Maria Theresiastraat 42<br />8400 Oostende, België</p>
            <a href="tel:0477583513" className="text-[#7A6E68] hover:text-white transition-colors">0477 58 35 13</a>
            <a href="#contact" className="inline-flex items-center gap-2 border border-[#B8860B] text-[#B8860B] font-medium text-sm tracking-wide uppercase px-6 py-3 rounded-full hover:bg-[#B8860B] hover:text-white transition-all duration-300 mt-2 w-fit">Afspraak maken</a>
          </div>
        </div>
        <div className="border-t border-white/10 px-6 py-5 max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-[#7A6E68]">
          <span>© {new Date().getFullYear()} Danny ✂ — Alle rechten voorbehouden</span>
          <span className="italic text-[#B8860B]">Gebouwd voor Oostende</span>
        </div>
      </footer>
    </div>
  );
}