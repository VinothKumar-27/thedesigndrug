import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Minus,
  Plus,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Clock,
} from "lucide-react";

import hero from "@/assets/hero.jpg";
import about from "@/assets/about.jpg";
import p1 from "@/assets/project-1.jpg";
import p2 from "@/assets/project-2.jpg";
import p3 from "@/assets/project-3.jpg";
import p4 from "@/assets/project-4.jpg";
import p5 from "@/assets/project-5.jpg";
import p6 from "@/assets/project-6.jpg";
import consult from "@/assets/consult.jpg";
import logoAsset from "@/assets/design-drug-logo.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Design Drug — Award-Winning Interior Studio, Bhubaneswar" },
      {
        name: "description",
        content:
          "Award-winning interior design studio based in Bhubaneswar. Bespoke residential and commercial interiors across India, led by Samprit Saurav Panigrahi.",
      },
      { property: "og:title", content: "The Design Drug — Interior Studio" },
      {
        property: "og:description",
        content: "Designing spaces that inspire everyday living. Since 2020.",
      },
      { property: "og:image", content: logoAsset.url },
    ],
  }),
  component: Home,
});

/* ---------- Reveal on scroll ---------- */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Home() {
  useReveal();
  return (
    <div className="bg-background text-foreground">
      <ScrollProgress />
      <Nav />
      <Hero />
      <About />
      <Philosophy />
      <Services />
      <Process />
      <Projects />
      <Styles />
      <WhyUs />
      <Testimonials />
      <Stats />
      <FAQ />
      <Instagrams />
      <Consultation />
      <Contact />
      <Footer />
      <BackToTop />
    </div>
  );
}

/* ============ NAV ============ */
function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    ["About", "#about"],
    ["Philosophy", "#philosophy"],
    ["Services", "#services"],
    ["Projects", "#projects"],
    ["Process", "#process"],
    ["Contact", "#contact"],
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid
          ? "bg-background/95 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="container-luxe flex items-center justify-between py-5">
        <a href="#top" className="flex items-center gap-3">
          <img
            src={logoAsset.url}
            alt="The Design Drug"
            width={40}
            height={40}
            className="size-9 object-contain"
          />
          <span className="font-button text-[0.7rem] tracking-[0.32em] uppercase text-primary">
            The Design Drug
          </span>
        </a>
        <nav className="hidden lg:flex items-center gap-9">
          {links.map(([l, h]) => (
            <a
              key={h}
              href={h}
              className="font-button text-[0.72rem] tracking-[0.22em] uppercase text-primary/80 hover:text-primary transition-colors relative after:content-[''] after:absolute after:left-0 after:-bottom-1.5 after:h-px after:w-0 after:bg-primary after:transition-all hover:after:w-full"
            >
              {l}
            </a>
          ))}
        </nav>
        <a href="#consultation" className="hidden lg:inline-flex btn-luxe">
          Book Consultation
        </a>
        <button
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden p-2 text-primary"
          aria-label="Menu"
        >
          <div className="space-y-1.5">
            <span className="block h-px w-6 bg-primary" />
            <span className="block h-px w-6 bg-primary" />
          </div>
        </button>
      </div>
      {open && (
        <div className="lg:hidden border-t border-border bg-background">
          <div className="container-luxe py-6 flex flex-col gap-5">
            {links.map(([l, h]) => (
              <a
                key={h}
                href={h}
                onClick={() => setOpen(false)}
                className="font-button text-xs tracking-[0.22em] uppercase text-primary"
              >
                {l}
              </a>
            ))}
            <a href="#consultation" onClick={() => setOpen(false)} className="btn-luxe self-start">
              Book Consultation
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

/* ============ HERO ============ */
function Hero() {
  return (
    <section id="top" className="relative min-h-screen w-full overflow-hidden">
      <img
        src={hero}
        alt="Luxury minimalist living interior"
        className="absolute inset-0 h-full w-full object-cover"
        width={1920}
        height={1280}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/55" />
      <div className="relative container-luxe min-h-screen flex flex-col justify-end pb-28 pt-40">
        <div className="max-w-4xl">
          <p className="eyebrow text-white/80 mb-6 reveal">
            The Design Drug · Award-Winning Studio · Since 2020
          </p>
          <h1 className="font-display text-white text-[2.6rem] sm:text-6xl lg:text-[5.5rem] leading-[1.02] tracking-tight reveal">
            Designing spaces<br />
            that inspire <em className="italic font-normal">everyday living.</em>
          </h1>
          <p className="mt-8 max-w-xl text-white/85 text-base md:text-lg leading-relaxed reveal">
            Luxury interior design tailored to your lifestyle through thoughtful
            planning, timeless aesthetics, and flawless execution.
          </p>
          <div className="mt-10 flex flex-wrap gap-3 reveal">
            <a
              href="#projects"
              className="btn-luxe bg-white text-primary border-white hover:bg-transparent hover:text-white"
            >
              View Our Projects <ArrowRight className="size-3.5" />
            </a>
            <a
              href="#consultation"
              className="btn-luxe-outline border-white/70 text-white hover:bg-white hover:text-primary"
            >
              Book a Consultation
            </a>
          </div>
        </div>
        <a
          href="#about"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/80 hover:text-white flex flex-col items-center gap-2"
        >
          <span className="eyebrow text-white/70 text-[0.6rem]">Scroll</span>
          <ChevronDown className="size-4 animate-bounce" />
        </a>
      </div>
    </section>
  );
}

/* ============ ABOUT ============ */
function About() {
  return (
    <section id="about" className="py-28 md:py-40">
      <div className="container-luxe grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <div className="reveal relative">
          <img
            src={about}
            alt="Designer at studio"
            width={1200}
            height={1400}
            loading="lazy"
            className="w-full aspect-[4/5] object-cover"
          />
          <div className="absolute -bottom-6 -right-6 hidden md:block bg-background border border-border px-6 py-5">
            <p className="font-display text-3xl text-primary">08<span className="text-secondary">+</span></p>
            <p className="eyebrow mt-1">Years of craft</p>
          </div>
        </div>
        <div className="reveal">
          <p className="eyebrow">About the studio</p>
          <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05] text-primary">
            Quietly considered. <em className="italic font-normal">Deeply intentional.</em>
          </h2>
          <div className="hairline my-10 w-24" />
          <p className="text-secondary leading-relaxed text-lg max-w-xl">
            We believe every space has the potential to become extraordinary.
            By combining creativity, functionality, and attention to detail,
            we craft interiors that reflect each client's personality while
            maintaining timeless elegance and lasting quality.
          </p>
          <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
            {[
              ["150+", "Projects"],
              ["100+", "Clients"],
              ["20+", "Experts"],
            ].map(([n, l]) => (
              <div key={l}>
                <p className="font-display text-3xl text-primary">{n}</p>
                <p className="eyebrow mt-1">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ PHILOSOPHY ============ */
function Philosophy() {
  const items = [
    ["Timeless Design", "Interiors that age with grace, never with trend."],
    ["Functional Planning", "Layouts shaped around the way you actually live."],
    ["Bespoke Interiors", "Each scheme drawn for a single home, never repeated."],
    ["Premium Materials", "Stone, oak, brass, linen — sourced with intention."],
    ["Sustainable Choices", "Low-impact specifications without aesthetic compromise."],
    ["Attention to Detail", "Reveal lines, joinery, hardware — refined to the millimetre."],
  ];
  return (
    <section id="philosophy" className="py-28 md:py-40 bg-surface">
      <div className="container-luxe">
        <div className="max-w-3xl reveal">
          <p className="eyebrow">Our philosophy</p>
          <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl text-primary leading-[1.05]">
            Six principles that <em className="italic font-normal">shape every room.</em>
          </h2>
        </div>
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {items.map(([t, d], i) => (
            <div
              key={t}
              className="reveal bg-surface p-10 lg:p-12 group hover:bg-background transition-colors"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <p className="font-display text-5xl text-accent/40 group-hover:text-primary transition-colors">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-6 font-display text-2xl text-primary">{t}</h3>
              <p className="mt-3 text-secondary leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ SERVICES ============ */
function Services() {
  const services = [
    "Residential Interior Design",
    "Commercial Interiors",
    "Luxury Villas",
    "Space Planning",
    "Modular Kitchen Design",
    "Furniture & Décor Selection",
    "Turnkey Interior Solutions",
    "Renovation & Remodeling",
    "3D Visualization",
  ];
  return (
    <section id="services" className="py-28 md:py-40">
      <div className="container-luxe">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-12 lg:gap-24 items-end mb-16">
          <div className="reveal">
            <p className="eyebrow">Services</p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl text-primary leading-[1.05]">
              A complete <em className="italic font-normal">design practice.</em>
            </h2>
          </div>
          <p className="text-secondary leading-relaxed text-lg max-w-xl reveal">
            From the first conversation to the final styled object, our studio
            handles every layer of an interior — so the result feels resolved,
            considered, and entirely yours.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {services.map((s, i) => (
            <a
              key={s}
              href="#consultation"
              className="reveal bg-background p-10 lg:p-12 group hover:bg-primary transition-all duration-500 flex items-start justify-between gap-6"
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              <div>
                <p className="eyebrow group-hover:text-primary-foreground/70 transition-colors">
                  0{i + 1}
                </p>
                <h3 className="mt-4 font-display text-2xl text-primary group-hover:text-primary-foreground transition-colors">
                  {s}
                </h3>
              </div>
              <ArrowUpRight className="size-5 text-secondary group-hover:text-primary-foreground transition-all group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ PROCESS ============ */
function Process() {
  const steps = [
    ["Initial Consultation", "We listen — your life, your taste, your space."],
    ["Requirement Analysis", "Brief, budget, timeline, and aspirations defined."],
    ["Space Planning", "Architectural layout drawn to serve real living."],
    ["Concept Design", "Mood, palette, and material direction proposed."],
    ["Material Selection", "Stone, wood, fabric and finishes curated together."],
    ["3D Visualization", "Photoreal renders before a single piece is ordered."],
    ["Project Execution", "On-site delivery with disciplined craftsmanship."],
    ["Final Styling & Handover", "The last details — and the keys to your home."],
  ];
  return (
    <section id="process" className="py-28 md:py-40 bg-surface">
      <div className="container-luxe">
        <div className="max-w-3xl reveal">
          <p className="eyebrow">The process</p>
          <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl text-primary leading-[1.05]">
            Eight steps, <em className="italic font-normal">one calm journey.</em>
          </h2>
        </div>
        <div className="mt-16 relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />
          <div className="space-y-14">
            {steps.map(([t, d], i) => {
              const left = i % 2 === 0;
              return (
                <div key={t} className={`reveal relative md:grid md:grid-cols-2 md:gap-16 items-start`}>
                  <div className={`pl-14 md:pl-0 ${left ? "md:text-right md:pr-16" : "md:col-start-2 md:pl-16"}`}>
                    <p className="font-display text-5xl text-accent/30">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-3 font-display text-2xl md:text-3xl text-primary">{t}</h3>
                    <p className="mt-2 text-secondary leading-relaxed max-w-md md:inline-block">
                      {d}
                    </p>
                  </div>
                  <div
                    className={`absolute top-2 left-4 md:left-1/2 size-2.5 rounded-full bg-primary -translate-x-[5px] md:-translate-x-[5px] ring-4 ring-surface`}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ PROJECTS ============ */
function Projects() {
  const projects = [
    { img: p1, name: "Linen House", cat: "Bedroom · Residence", span: "tall" },
    { img: p2, name: "Indigo Kitchen", cat: "Kitchen · Apartment", span: "wide" },
    { img: p3, name: "Heritage Table", cat: "Dining · Townhouse", span: "tall" },
    { img: p4, name: "Cap d'Antibes", cat: "Villa · Coastal", span: "wide" },
    { img: p5, name: "Travertine Bath", cat: "Bathroom · Penthouse", span: "tall" },
    { img: p6, name: "Walnut Study", cat: "Office · Residence", span: "wide" },
  ];
  return (
    <section id="projects" className="py-28 md:py-40">
      <div className="container-luxe">
        <div className="flex flex-wrap items-end justify-between gap-8 mb-14">
          <div className="reveal">
            <p className="eyebrow">Featured projects</p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl text-primary leading-[1.05]">
              Selected work <em className="italic font-normal">from the studio.</em>
            </h2>
          </div>
          <a href="#consultation" className="reveal btn-luxe-outline">
            Start a project
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <figure
              key={p.name}
              className={`reveal group cursor-pointer overflow-hidden ${
                p.span === "tall" ? "lg:row-span-2" : ""
              }`}
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <div className="overflow-hidden">
                <img
                  src={p.img}
                  alt={p.name}
                  loading="lazy"
                  className={`w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105 ${
                    p.span === "tall" ? "aspect-[3/4] lg:aspect-[3/5]" : "aspect-[4/3]"
                  }`}
                />
              </div>
              <figcaption className="mt-5 flex items-end justify-between gap-4">
                <div>
                  <p className="eyebrow">{p.cat}</p>
                  <h3 className="font-display text-2xl text-primary mt-1.5">{p.name}</h3>
                </div>
                <ArrowUpRight className="size-5 text-secondary transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ STYLES ============ */
function Styles() {
  const styles = [
    ["Modern Luxury", p4],
    ["Contemporary", p2],
    ["Minimalist", p5],
    ["Scandinavian", p1],
    ["Japandi", p3],
    ["Industrial", p6],
    ["Classic Modern", hero],
  ];
  return (
    <section className="py-28 md:py-40 bg-primary text-primary-foreground">
      <div className="container-luxe">
        <div className="max-w-3xl reveal">
          <p className="eyebrow text-primary-foreground/70">Design styles</p>
          <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05]">
            Aesthetics we <em className="italic font-normal">shape with intent.</em>
          </h2>
        </div>
        <div className="mt-16 flex gap-5 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-thin -mx-6 px-6 md:mx-0 md:px-0">
          {styles.map(([name, img], i) => (
            <div
              key={name as string}
              className="reveal group relative shrink-0 w-[78%] sm:w-[46%] lg:w-[28%] snap-start overflow-hidden"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="overflow-hidden aspect-[3/4]">
                <img
                  src={img as string}
                  alt={name as string}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="eyebrow text-primary-foreground/70">0{i + 1}</p>
                <h3 className="font-display text-2xl mt-1">{name as string}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ WHY US ============ */
function WhyUs() {
  const items = [
    "Personalized Design Solutions",
    "Transparent Process",
    "On-Time Project Delivery",
    "Experienced Design Team",
    "Premium Material Selection",
    "End-to-End Execution",
    "Dedicated Client Support",
  ];
  return (
    <section className="py-28 md:py-40">
      <div className="container-luxe grid lg:grid-cols-[1fr_1.4fr] gap-16 lg:gap-24">
        <div className="reveal">
          <p className="eyebrow">Why choose us</p>
          <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl text-primary leading-[1.05]">
            Reasons clients <em className="italic font-normal">stay with us.</em>
          </h2>
          <p className="mt-8 text-secondary text-lg leading-relaxed max-w-md">
            We work with a small number of clients each year, which means every
            project receives our full creative attention.
          </p>
        </div>
        <ul className="reveal divide-y divide-border border-y border-border">
          {items.map((it, i) => (
            <li key={it} className="py-6 flex items-baseline justify-between gap-6 group">
              <span className="font-button text-[0.7rem] tracking-[0.28em] uppercase text-accent/70 w-10">
                0{i + 1}
              </span>
              <span className="font-display text-2xl md:text-3xl text-primary flex-1">
                {it}
              </span>
              <Plus className="size-4 text-secondary transition-transform group-hover:rotate-90" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ============ TESTIMONIALS ============ */
function Testimonials() {
  const t = [
    {
      q: "The Design Drug reshaped not just our home but the way we live in it. Every detail feels considered, calm, and unmistakably ours.",
      n: "Ananya Mohanty",
      r: "Apartment · Bhubaneswar",
    },
    {
      q: "A studio of quiet rigour. Samprit and his team balanced our brief, our budget and our family with extraordinary grace.",
      n: "Rohit & Priya Das",
      r: "Villa · Cuttack",
    },
    {
      q: "The interiors look like a magazine — but more importantly, they feel like home. We couldn't have asked for more.",
      n: "Meera Subramanian",
      r: "Penthouse · Bengaluru",
    },
  ];
  const [i, setI] = useState(0);
  const cur = t[i];
  return (
    <section className="py-28 md:py-40 bg-surface">
      <div className="container-luxe">
        <p className="eyebrow reveal">Client voices</p>
        <div className="mt-10 grid lg:grid-cols-[3fr_1fr] gap-12 items-end">
          <blockquote key={i} className="reveal">
            <p className="font-display text-3xl md:text-4xl lg:text-5xl leading-[1.18] text-primary">
              <span className="text-accent/60 mr-2">“</span>
              {cur.q}
              <span className="text-accent/60 ml-1">”</span>
            </p>
            <footer className="mt-10 flex items-center gap-5">
              <div className="size-12 rounded-full bg-primary text-primary-foreground grid place-items-center font-display text-lg">
                {cur.n[0]}
              </div>
              <div>
                <p className="font-button text-sm font-semibold tracking-wider uppercase text-primary">
                  {cur.n}
                </p>
                <p className="text-secondary text-sm mt-1">{cur.r}</p>
              </div>
            </footer>
          </blockquote>
          <div className="reveal flex lg:flex-col gap-3 lg:items-end">
            {t.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setI(idx)}
                aria-label={`Testimonial ${idx + 1}`}
                className={`h-px transition-all ${
                  i === idx ? "w-16 bg-primary" : "w-10 bg-border"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ STATS ============ */
function Counter({ to, suffix = "+" }: { to: number; suffix?: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          const start = performance.now();
          const dur = 1600;
          const step = (now: number) => {
            const p = Math.min(1, (now - start) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            setN(Math.round(to * eased));
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          io.unobserve(el);
        }
      });
    });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return (
    <span ref={ref} className="font-display text-5xl md:text-7xl text-primary">
      {n}
      <span className="text-accent">{suffix}</span>
    </span>
  );
}

function Stats() {
  const stats: [number, string, string?][] = [
    [150, "Projects Completed"],
    [100, "Happy Clients"],
    [8, "Years of Experience"],
    [20, "Design Experts"],
  ];
  return (
    <section className="py-24 md:py-32 border-y border-border">
      <div className="container-luxe grid grid-cols-2 lg:grid-cols-4 gap-12">
        {stats.map(([n, l]) => (
          <div key={l} className="reveal">
            <Counter to={n} />
            <p className="mt-4 eyebrow">{l}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ============ FAQ ============ */
function FAQ() {
  const qs = [
    [
      "How long does an interior project take?",
      "A typical residence runs eight to fourteen weeks on site, with two to four weeks of design beforehand. Larger villas and commercial projects scale from there.",
    ],
    [
      "Do you provide turnkey solutions?",
      "Yes. We can deliver design only, design and procurement, or fully turnkey — including site execution and final styling.",
    ],
    [
      "Can you work within my budget?",
      "Every brief begins with a transparent budget conversation. We design within real numbers and propose specifications that respect them.",
    ],
    [
      "Do you offer 3D visualization before execution?",
      "Always. Each room is presented in photoreal renders so you can experience the interior before it is built.",
    ],
    [
      "Which cities do you serve?",
      "Our studio is based in Bhubaneswar and we work across India — from Odisha and the eastern region to projects PAN India.",
    ],
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-28 md:py-40">
      <div className="container-luxe grid lg:grid-cols-[1fr_2fr] gap-16 lg:gap-24">
        <div className="reveal">
          <p className="eyebrow">FAQ</p>
          <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl text-primary leading-[1.05]">
            Considered <em className="italic font-normal">answers.</em>
          </h2>
        </div>
        <div className="reveal divide-y divide-border border-y border-border">
          {qs.map(([q, a], i) => {
            const isOpen = open === i;
            return (
              <div key={q}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full py-6 flex items-center justify-between gap-6 text-left"
                >
                  <span className="font-display text-xl md:text-2xl text-primary">{q}</span>
                  {isOpen ? (
                    <Minus className="size-4 text-primary shrink-0" />
                  ) : (
                    <Plus className="size-4 text-primary shrink-0" />
                  )}
                </button>
                <div
                  className={`grid transition-all duration-500 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100 pb-6" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-secondary leading-relaxed text-lg max-w-2xl">{a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ============ INSTAGRAM ============ */
function Instagrams() {
  const imgs = [p1, p2, p3, p4, p5, p6, about, hero];
  return (
    <section className="py-28 md:py-40 bg-surface">
      <div className="container-luxe">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <div className="reveal">
            <p className="eyebrow">Instagram</p>
            <h2 className="mt-4 font-display text-3xl md:text-5xl text-primary">
              @thedesigndrug
            </h2>
          </div>
          <a
            href="https://www.instagram.com/thedesigndrug/"
            target="_blank"
            rel="noopener noreferrer"
            className="reveal font-button text-xs tracking-[0.22em] uppercase text-primary flex items-center gap-2 hover:gap-3 transition-all"
          >
            Follow the studio <ArrowUpRight className="size-4" />
          </a>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {imgs.map((src, i) => (
            <a
              key={i}
              href="https://www.instagram.com/thedesigndrug/"
              target="_blank"
              rel="noopener noreferrer"
              className="reveal group relative overflow-hidden aspect-square"
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              <img
                src={src}
                alt=""
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/40 transition-colors duration-500 grid place-items-center">
                <Instagram className="size-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ CONSULTATION ============ */
function Consultation() {
  return (
    <section id="consultation" className="relative">
      <div className="relative h-[70vh] min-h-[480px] overflow-hidden">
        <img
          src={consult}
          alt=""
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/55" />
        <div className="relative container-luxe h-full flex items-center">
          <div className="max-w-2xl reveal">
            <p className="eyebrow text-white/70">Begin</p>
            <h2 className="mt-4 font-display text-white text-4xl md:text-6xl lg:text-7xl leading-[1.05]">
              Let's design your dream space <em className="italic font-normal">together.</em>
            </h2>
            <p className="mt-6 text-white/85 text-lg max-w-lg leading-relaxed">
              Book a consultation with our design experts and begin your journey
              toward a beautifully crafted interior.
            </p>
            <a
              href="#contact"
              className="mt-10 btn-luxe bg-white text-primary border-white hover:bg-transparent hover:text-white"
            >
              Schedule a Consultation <ArrowRight className="size-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ CONTACT ============ */
function Contact() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };
  return (
    <section id="contact" className="py-28 md:py-40">
      <div className="container-luxe grid lg:grid-cols-2 gap-16 lg:gap-24">
        <div className="reveal">
          <p className="eyebrow">Get in touch</p>
          <h2 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl text-primary leading-[1.05]">
            Tell us about <em className="italic font-normal">your space.</em>
          </h2>

          {sent ? (
            <div className="mt-12 border border-border p-10">
              <p className="font-display text-2xl text-primary">Thank you.</p>
              <p className="mt-3 text-secondary">
                Your message has been received. A member of our studio will be in
                touch within two working days.
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="mt-12 space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <Field label="Name" name="name" required />
                <Field label="Email" name="email" type="email" required />
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <Field label="Phone" name="phone" type="tel" />
                <Field label="Project Type" name="type" />
              </div>
              <Field label="Estimated Budget" name="budget" />
              <Field label="Message" name="message" textarea />
              <button type="submit" className="btn-luxe mt-4">
                Send Inquiry <ArrowRight className="size-3.5" />
              </button>
            </form>
          )}
        </div>

        <div className="reveal lg:pl-10 lg:border-l lg:border-border">
          <div className="space-y-10">
            <InfoBlock
              icon={<MapPin className="size-4" />}
              title="Studio"
              lines={["VSS Nagar, Bhubaneswar", "Odisha, India 751007"]}
            />
            <InfoBlock
              icon={<Phone className="size-4" />}
              title="Telephone"
              lines={["+91 77358 83974"]}
            />
            <InfoBlock
              icon={<Mail className="size-4" />}
              title="Email"
              lines={["hello@thedesigndrug.com"]}
            />
            <InfoBlock
              icon={<Clock className="size-4" />}
              title="Hours"
              lines={["Monday – Saturday  ·  10:00 – 19:00", "Sunday by appointment"]}
            />
          </div>
          <div className="mt-12 aspect-[4/3] overflow-hidden border border-border">
            <iframe
              title="Studio location"
              className="w-full h-full grayscale"
              src="https://www.openstreetmap.org/export/embed.html?bbox=85.815%2C20.290%2C85.855%2C20.315&layer=mapnik&marker=20.3025%2C85.8350"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  textarea,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  textarea?: boolean;
}) {
  const cls =
    "peer w-full border-0 border-b border-border bg-transparent py-3 text-primary placeholder-transparent focus:border-primary focus:outline-none transition-colors";
  return (
    <label className="block relative">
      {textarea ? (
        <textarea
          name={name}
          rows={3}
          placeholder={label}
          required={required}
          className={cls + " resize-none"}
        />
      ) : (
        <input
          name={name}
          type={type}
          placeholder={label}
          required={required}
          className={cls}
        />
      )}
      <span className="absolute left-0 -top-3 eyebrow text-[0.62rem] text-secondary peer-placeholder-shown:top-3 peer-placeholder-shown:text-secondary peer-focus:-top-3 peer-focus:text-primary transition-all pointer-events-none">
        {label}
      </span>
    </label>
  );
}

function InfoBlock({
  icon,
  title,
  lines,
}: {
  icon: React.ReactNode;
  title: string;
  lines: string[];
}) {
  return (
    <div className="flex gap-5">
      <div className="size-10 border border-border grid place-items-center text-primary shrink-0">
        {icon}
      </div>
      <div>
        <p className="eyebrow">{title}</p>
        {lines.map((l) => (
          <p key={l} className="mt-2 text-primary leading-relaxed">
            {l}
          </p>
        ))}
      </div>
    </div>
  );
}

/* ============ FOOTER ============ */
function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-20 pb-10">
      <div className="container-luxe">
        <div className="grid lg:grid-cols-[2fr_1fr_1fr_1.4fr] gap-12">
          <div>
            <div className="flex items-center gap-3">
              <img
                src={logoAsset.url}
                alt="The Design Drug"
                width={44}
                height={44}
                className="size-11 object-contain"
              />
              <span className="font-button text-[0.75rem] tracking-[0.32em] uppercase text-primary-foreground">
                The Design Drug
              </span>
            </div>
            <p className="mt-6 text-primary-foreground/70 leading-relaxed max-w-sm">
              Award-winning interior design studio based in Bhubaneswar, Odisha —
              crafting bespoke residential and commercial interiors PAN India.
              Led by Samprit Saurav Panigrahi.
            </p>
            <div className="mt-8 flex gap-3">
              <a
                href="https://www.instagram.com/thedesigndrug/"
                target="_blank"
                rel="noopener noreferrer"
                className="size-10 border border-primary-foreground/25 grid place-items-center hover:bg-primary-foreground hover:text-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="size-4" />
              </a>
              <SocialIcon><Linkedin className="size-4" /></SocialIcon>
            </div>
          </div>

          <FooterCol title="Studio" links={["About", "Philosophy", "Process", "Journal"]} />
          <FooterCol title="Work" links={["Projects", "Services", "Styles", "FAQ"]} />

          <div>
            <p className="eyebrow text-primary-foreground/60">Newsletter</p>
            <p className="mt-4 text-primary-foreground/75 leading-relaxed">
              Quiet updates from the studio. Occasional, never noisy.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-6 flex border-b border-primary-foreground/30 focus-within:border-primary-foreground transition-colors"
            >
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 bg-transparent py-3 placeholder-primary-foreground/40 focus:outline-none"
              />
              <button className="px-2 text-primary-foreground/80 hover:text-primary-foreground">
                <ArrowRight className="size-4" />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-primary-foreground/15 flex flex-wrap items-center justify-between gap-4 text-xs text-primary-foreground/55 font-button tracking-wider uppercase">
          <p>© {new Date().getFullYear()} The Design Drug. All rights reserved.</p>
          <p>Bhubaneswar · PAN India</p>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ children }: { children: React.ReactNode }) {
  return (
    <a
      href="#"
      className="size-10 border border-primary-foreground/25 grid place-items-center hover:bg-primary-foreground hover:text-primary transition-colors"
    >
      {children}
    </a>
  );
}

function FooterCol({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <p className="eyebrow text-primary-foreground/60">{title}</p>
      <ul className="mt-4 space-y-3">
        {links.map((l) => (
          <li key={l}>
            <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
              {l}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ============ UTILITIES ============ */
function ScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setP(max > 0 ? (h.scrollTop / max) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className="fixed top-0 left-0 right-0 h-[2px] z-[60] bg-transparent">
      <div
        className="h-full bg-primary transition-[width] duration-150"
        style={{ width: `${p}%` }}
      />
    </div>
  );
}

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className={`fixed bottom-8 right-8 z-50 size-12 bg-primary text-primary-foreground grid place-items-center transition-all duration-500 ${
        show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      <ChevronDown className="size-4 rotate-180" />
    </button>
  );
}
