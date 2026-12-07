import { useEffect, useRef, useState } from 'react';
import { Download } from 'lucide-react';
import { Reveal, Magnetic, useMouseParallax } from './interactions';

/* ============================================================
   HERO — tipografía expresiva, parallax, reloj en vivo
   ============================================================ */
export function Hero() {
  const blob1 = useMouseParallax(0.04);
  const blob2 = useMouseParallax(-0.03);
  const [time, setTime] = useState('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const tick = () => {
      const d = new Date();
      setTime(
        d.toLocaleTimeString('es-ES', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
      );
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative min-h-screen w-full overflow-hidden grain">
      {/* Floating gradient blobs */}
      <div
        ref={blob1}
        className="pointer-events-none absolute -top-40 -right-32 h-[55rem] w-[55rem] rounded-full bg-azur-200/50 blur-3xl animate-float-slow"
      />
      <div
        ref={blob2}
        className="pointer-events-none absolute top-1/3 -left-40 h-[40rem] w-[40rem] rounded-full bg-azur-300/30 blur-3xl animate-float-slow"
        style={{ animationDelay: '-3s' }}
      />

      {/* Top bar */}
      <header className="absolute top-0 left-0 right-0 z-20 px-6 md:px-12 pt-8">
        <div className="flex items-center justify-between">
          <div className={`font-mono text-xs tracking-[0.3em] text-azur-700 transition-opacity duration-1000 ${mounted ? 'opacity-100' : 'opacity-0'}`}>
            AZUR<span className="text-azur-400">/</span>01
          </div>
          <nav className="hidden md:flex items-center gap-10 font-mono text-[11px] uppercase tracking-[0.25em] text-azur-700">
            <a href="#manifiesto" className="hover:text-azur-500 transition-colors">Manifiesto</a>
            <a href="#tipografia" className="hover:text-azur-500 transition-colors">Tipografía</a>
            <a href="#experiencia" className="hover:text-azur-500 transition-colors">Experiencia</a>
            <a href="#contacto" className="hover:text-azur-500 transition-colors">Contacto</a>
          </nav>
          <div className="font-mono text-xs tracking-[0.2em] text-azur-500 tabular-nums">
            {time || '00:00:00'}
          </div>
        </div>
      </header>

      {/* Main composition */}
      <div className="relative z-10 flex min-h-screen flex-col justify-center px-6 md:px-12">
        <div className="max-w-[1600px] mx-auto w-full">
          {/* Eyebrow */}
          <div className={`overflow-hidden transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <p className="font-mono text-[11px] md:text-xs uppercase tracking-[0.4em] text-azur-500 mb-6 md:mb-10">
              <span className="inline-block w-8 h-px bg-azur-400 align-middle mr-3" />
              Una experiencia tipográfica inmersiva
            </p>
          </div>

          {/* Display headline — mixed type families */}
          <h1 className="leading-[0.82] tracking-tight">
            <span
              className={`block font-serif italic font-light text-[19vw] md:text-[15vw] lg:text-[13rem] text-azur-950 transition-all duration-1000 ease-out ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: '100ms' }}
            >
              Azur
            </span>
            <span className="flex flex-wrap items-baseline gap-x-6 gap-y-0 mt-2 md:mt-4">
              <span
                className={`font-sans font-extrabold uppercase text-[8vw] md:text-[5.5vw] lg:text-[5.5rem] text-azur-600 leading-none transition-all duration-1000 ease-out ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: '300ms' }}
              >
                habita
              </span>
              <span
                className={`font-serif italic font-light text-[8vw] md:text-[5.5vw] lg:text-[5.5rem] text-azur-300 leading-none transition-all duration-1000 ease-out ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: '450ms' }}
              >
                el
              </span>
              <span
                className={`font-sans font-extrabold uppercase text-[8vw] md:text-[5.5vw] lg:text-[5.5rem] text-azur-600 leading-none transition-all duration-1000 ease-out ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: '600ms' }}
              >
                azul
              </span>
            </span>
          </h1>

          {/* Sub block */}
          <div className="mt-10 md:mt-16 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-end">
            <div
              className={`md:col-span-5 transition-all duration-1000 ease-out ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
              style={{ transitionDelay: '800ms' }}
            >
              <p className="font-sans font-light text-base md:text-lg text-azur-800 leading-relaxed text-pretty max-w-md">
                Un espacio donde la tipografía deja de ser texto y se convierte en
                <span className="font-serif italic text-azur-600"> paisaje</span>. Donde cada
                letra respira, se mueve y te invita a perderte.
              </p>
            </div>

            <div
              className={`md:col-span-3 md:col-start-9 flex md:justify-end transition-all duration-1000 ease-out ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
              style={{ transitionDelay: '1000ms' }}
            >
              <Magnetic strength={0.4}>
                <a
                  href="#manifiesto"
                  className="group inline-flex items-center gap-3 rounded-full border border-azur-300 px-7 py-3.5 font-mono text-[11px] uppercase tracking-[0.25em] text-azur-700 hover:bg-azur-600 hover:text-white hover:border-azur-600 transition-all duration-500"
                >
                  Entra
                  <span className="inline-block transition-transform duration-500 group-hover:translate-x-1">→</span>
                </a>
              </Magnetic>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-azur-400">Desliza</span>
        <div className="h-12 w-px bg-gradient-to-b from-azur-400 to-transparent animate-shimmer" />
      </div>

      {/* Corner marks */}
      <CornerMark className="bottom-6 left-6" text="N 40°24'" />
      <CornerMark className="bottom-6 right-6" text="W 3°41'" />
    </section>
  );
}

function CornerMark({ className, text }: { className: string; text: string }) {
  return (
    <div className={`absolute z-20 font-mono text-[10px] tracking-[0.2em] text-azur-400 hidden md:block ${className}`}>
      {text}
    </div>
  );
}

/* ============================================================
   MARQUEE — cinta tipográfica infinita
   ============================================================ */
export function Marquee() {
  const words = ['Inmersivo', 'Tipográfico', 'Minimalista', 'Sensorial', 'Azul', 'Blanco', 'Composición', 'Estructura'];
  const items = [...words, ...words];
  return (
    <div className="relative py-8 md:py-12 border-y border-azur-200 overflow-hidden bg-azur-50">
      <div className="flex marquee-track whitespace-nowrap">
        {items.map((w, i) => (
          <span key={i} className="flex items-center">
            <span className={`px-8 ${i % 2 === 0 ? 'font-serif italic font-light text-4xl md:text-6xl text-azur-800' : 'font-sans font-extrabold uppercase text-3xl md:text-5xl text-azur-300'}`}>
              {w}
            </span>
            <span className="text-azur-300 text-3xl">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   MANIFIESTO — texto editorial a gran escala
   ============================================================ */
export function Manifiesto() {
  return (
    <section id="manifiesto" className="relative py-32 md:py-48 px-6 md:px-12 overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-azur-500 mb-12 md:mb-20">
            01 — Manifiesto
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-9 md:col-start-2">
            <Reveal>
              <p className="font-serif text-3xl md:text-5xl lg:text-6xl leading-[1.15] text-azur-900 text-balance">
                Creemos que una página no es un contenedor de información,
                <span className="italic font-light text-azur-500"> sino un instrumento</span>.
                Cada espacio en blanco es una <span className="font-sans font-bold uppercase text-2xl md:text-4xl lg:text-5xl text-azur-600">respiración</span>,
                cada peso tipográfico una <span className="font-serif italic text-azur-400">emoción</span>,
                y cada composición un <span className="font-mono text-2xl md:text-4xl text-azur-700">[paisaje]</span> que se revela
                solo a quien se atreve a navegarlo.
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal stagger className="mt-20 md:mt-32 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {[
            { n: '01', t: 'Respirar', d: 'El blanco no es vacío, es oxígeno visual.' },
            { n: '02', t: 'Habitar', d: 'La letra construye espacio, no lo ocupa.' },
            { n: '03', t: 'Sentir', d: 'El peso de cada trazo tiene temperatura.' },
            { n: '04', t: 'Perderse', d: 'La navegación es un acto de descubrimiento.' },
          ].map((item) => (
            <div key={item.n} className="border-t border-azur-200 pt-5">
              <p className="font-mono text-xs text-azur-400 mb-3">{item.n}</p>
              <p className="font-serif text-2xl md:text-3xl text-azur-900 mb-2">{item.t}</p>
              <p className="font-sans font-light text-sm text-azur-600 leading-relaxed">{item.d}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* ============================================================
   TIPOGRAFÍA — showcase de familias y escalas
   ============================================================ */
export function Tipografia() {
  const [hovered, setHovered] = useState<number | null>(null);
  const fonts = [
    { name: 'Cormorant', family: 'font-serif italic', weight: 'font-light', sample: 'Aa', desc: 'Serif · Editorial · Itálica', size: 'text-7xl' },
    { name: 'Inter', family: 'font-sans', weight: 'font-extrabold', sample: 'Aa', desc: 'Sans · Neutro · Geométrica', size: 'text-7xl' },
    { name: 'Space Mono', family: 'font-mono', weight: 'font-normal', sample: 'Aa', desc: 'Mono · Técnica · Precisa', size: 'text-7xl' },
  ];

  return (
    <section id="tipografia" className="relative py-32 md:py-48 px-6 md:px-12 bg-azur-950 text-azur-50 overflow-hidden grain">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-azur-500 to-transparent" />

      <div className="max-w-[1400px] mx-auto">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-azur-400 mb-12 md:mb-20">
            02 — Tipografía
          </p>
        </Reveal>

        <Reveal>
          <h2 className="font-serif italic font-light text-5xl md:text-7xl lg:text-8xl text-azur-50 mb-16 md:mb-24 leading-[0.9]">
            Tres voces,<br />
            <span className="font-sans not-italic font-extrabold uppercase text-azur-400 text-4xl md:text-6xl lg:text-7xl">un mismo lenguaje</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-azur-800">
          {fonts.map((f, i) => (
            <Reveal key={f.name}>
              <div
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                className={`group relative bg-azur-950 p-8 md:p-12 h-full transition-colors duration-700 ${hovered === i ? 'bg-azur-900' : ''}`}
              >
                <div className="flex items-start justify-between mb-12">
                  <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-azur-500">
                    {String(i + 1).padStart(2, '0')}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-azur-500">
                    {f.desc}
                  </p>
                </div>
                <p className={`${f.family} ${f.weight} ${f.size} transition-transform duration-700 group-hover:scale-110 origin-left text-azur-50`}>
                  {f.sample}
                </p>
                <div className="mt-12 flex items-end justify-between">
                  <p className="font-serif text-2xl md:text-3xl text-azur-100">{f.name}</p>
                  <span className="font-mono text-xs text-azur-500">→</span>
                </div>
                <div className={`absolute bottom-0 left-0 h-px bg-azur-400 transition-all duration-700 ${hovered === i ? 'w-full' : 'w-0'}`} />
              </div>
            </Reveal>
          ))}
        </div>

        {/* Scale demonstration */}
        <Reveal className="mt-20 md:mt-32">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-azur-500 mb-10">Escala</p>
          <div className="space-y-4">
            {[
              { px: '120', cls: 'text-7xl md:text-8xl', fam: 'font-serif italic font-light' },
              { px: '64', cls: 'text-5xl md:text-6xl', fam: 'font-sans font-extrabold uppercase' },
              { px: '32', cls: 'text-3xl', fam: 'font-serif italic font-normal' },
              { px: '18', cls: 'text-lg', fam: 'font-sans font-light' },
              { px: '12', cls: 'text-xs', fam: 'font-mono' },
            ].map((row, i) => (
              <div key={i} className="flex items-baseline gap-6 border-b border-azur-800 pb-3 group hover:border-azur-500 transition-colors duration-500">
                <span className="font-mono text-[10px] text-azur-600 w-12 shrink-0">{row.px}</span>
                <span className={`${row.fam} ${row.cls} text-azur-50 transition-transform duration-500 group-hover:translate-x-2`}>
                  El azul no es un color, es una profundidad
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ============================================================
   EXPERIENCIA — grid interactivo con parallax
   ============================================================ */
export function Experiencia() {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      if (!ref.current) return;
      const r = ref.current.getBoundingClientRect();
      const center = r.top + r.height / 2 - window.innerHeight / 2;
      setOffset(center * -0.05);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const cards = [
    { n: 'I', t: 'Inmersión', d: 'El cursor deja de ser una flecha y se convierte en presencia. Cada movimiento es una respuesta.', tag: 'Interacción' },
    { n: 'II', t: 'Composición', d: 'La jerarquía no se impone, se descubre. El ojo viaja guiado por el contraste y el silencio.', tag: 'Estructura' },
    { n: 'III', t: 'Ritmo', d: 'El movimiento no es decoración. Es la forma en que el diseño te respira encima.', tag: 'Movimiento' },
    { n: 'IV', t: 'Profundidad', d: 'El azul no se acumula, se profundiza. Cada tono es una capa de distancia.', tag: 'Color' },
  ];

  return (
    <section id="experiencia" ref={ref} className="relative py-32 md:py-48 px-6 md:px-12 overflow-hidden">
      {/* Parallax background word */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-serif italic font-light text-[30vw] text-azur-100/60 whitespace-nowrap select-none"
        style={{ transform: `translate(-50%, -50%) translateY(${offset}px)` }}
      >
        experiencia
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-azur-500 mb-12 md:mb-20">
            03 — Experiencia
          </p>
        </Reveal>

        <Reveal>
          <h2 className="font-sans font-extrabold uppercase text-5xl md:text-7xl lg:text-8xl text-azur-950 mb-16 md:mb-24 leading-[0.9]">
            Cuatro capas<br />
            <span className="font-serif italic font-light normal-case text-azur-400">de sentir</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-azur-200">
          {cards.map((c) => (
            <Reveal key={c.n}>
              <div className="group relative bg-azur-50 p-10 md:p-14 h-full overflow-hidden transition-colors duration-700 hover:bg-white">
                <div className="flex items-start justify-between mb-10">
                  <span className="font-serif italic font-light text-5xl md:text-6xl text-azur-300 transition-colors duration-500 group-hover:text-azur-600">
                    {c.n}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-azur-400 border border-azur-200 rounded-full px-3 py-1">
                    {c.tag}
                  </span>
                </div>
                <h3 className="font-sans font-extrabold uppercase text-3xl md:text-4xl text-azur-900 mb-4">
                  {c.t}
                </h3>
                <p className="font-serif italic font-light text-xl md:text-2xl text-azur-600 leading-relaxed max-w-md">
                  {c.d}
                </p>
                <div className="absolute -bottom-2 -right-2 font-serif italic font-light text-[12rem] text-azur-100 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none">
                  {c.n}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   CITA — bloque editorial centrado
   ============================================================ */
export function Cita() {
  return (
    <section className="relative py-32 md:py-56 px-6 md:px-12 bg-azur-50 overflow-hidden">
      <div className="max-w-4xl mx-auto text-center">
        <Reveal>
          <span className="font-serif italic font-light text-[10rem] md:text-[16rem] text-azur-200 leading-none block -mb-8">
            "
          </span>
        </Reveal>
        <Reveal>
          <blockquote className="font-serif italic font-light text-3xl md:text-5xl lg:text-6xl text-azur-900 leading-[1.2] text-balance">
            El diseño no es cómo se ve,<br />
            <span className="font-sans not-italic font-extrabold uppercase text-2xl md:text-4xl lg:text-5xl text-azur-600">sómo se siente</span> al navegarlo.
          </blockquote>
        </Reveal>
        <Reveal>
          <p className="mt-12 font-mono text-xs uppercase tracking-[0.3em] text-azur-500">
            — Manifiesto Azur
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ============================================================
   CONTACTO / CTA final
   ============================================================ */
export function Contacto() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSent(true);
    setEmail('');
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contacto" className="relative py-32 md:py-48 px-6 md:px-12 bg-azur-950 text-azur-50 overflow-hidden grain">
      <div className="absolute -top-20 -right-20 h-[40rem] w-[40rem] rounded-full bg-azur-700/30 blur-3xl animate-float-slow" />

      <div className="relative z-10 max-w-[1400px] mx-auto">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-azur-400 mb-12">
            04 — Contacto
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-end">
          <div className="md:col-span-8">
            <Reveal>
              <h2 className="font-serif italic font-light text-6xl md:text-8xl lg:text-9xl text-azur-50 leading-[0.85] mb-8">
                ¿Te atreves<br />
                <span className="font-sans not-italic font-extrabold uppercase text-4xl md:text-6xl lg:text-7xl text-azur-400">a navegar?</span>
              </h2>
            </Reveal>
            <Reveal>
              <p className="font-sans font-light text-lg text-azur-300 max-w-md leading-relaxed">
                Déjanos tu correo. Te escribiremos cuando el azul tenga algo nuevo que decir.
              </p>
            </Reveal>
          </div>

          <div className="md:col-span-4">
            <Reveal>
              <form onSubmit={onSubmit} className="space-y-4">
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="tu@correo.com"
                    className="w-full bg-transparent border-b border-azur-700 pb-3 font-sans font-light text-lg text-azur-50 placeholder:text-azur-600 focus:outline-none focus:border-azur-400 transition-colors duration-300"
                  />
                </div>
                <Magnetic strength={0.2}>
                  <button
                    type="submit"
                    className="group inline-flex items-center gap-3 rounded-full bg-azur-500 px-8 py-3.5 font-mono text-[11px] uppercase tracking-[0.25em] text-white hover:bg-azur-400 transition-colors duration-500"
                  >
                    {sent ? 'Enviado ✓' : 'Suscribirme'}
                    {!sent && <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>}
                  </button>
                </Magnetic>
              </form>
            </Reveal>
            <Reveal>
              <a
                href="/AZUR-documentacion-sitio.pdf"
                download="AZUR-documentacion-sitio.pdf"
                className="group mt-6 inline-flex items-center gap-3 rounded-full border border-azur-700 px-7 py-3 font-mono text-[11px] uppercase tracking-[0.25em] text-azur-300 hover:border-azur-400 hover:text-azur-50 transition-colors duration-500"
              >
                <Download className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-y-0.5" />
                Documentación (PDF)
              </a>
            </Reveal>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-32 md:mt-40 pt-8 border-t border-azur-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="font-mono text-xs tracking-[0.3em] text-azur-500">
            AZUR<span className="text-azur-700">/</span>01 — MMXXVI
          </div>
          <div className="flex gap-8 font-mono text-[10px] uppercase tracking-[0.25em] text-azur-500">
            <a href="#" className="hover:text-azur-300 transition-colors">Instagram</a>
            <a href="#" className="hover:text-azur-300 transition-colors">Behance</a>
            <a href="#" className="hover:text-azur-300 transition-colors">Are.na</a>
          </div>
          <div className="font-mono text-[10px] tracking-[0.2em] text-azur-600">
            Hecho con azur en Madrid
          </div>
        </div>
      </div>
    </section>
  );
}
