"use client";

import Image from "next/image";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import {
  categories, enquiryUrl, expertise, journal, navigation, process, projects,
  services, sourcing, studioApproach, studioUrl, testimonials, type Category,
} from "../content";
import { Action, Arrow, Brand, Heading } from "./ui";

const projectUrl = (slug: string) => `${studioUrl}/projects/${slug}/`;
const mediaUrl = (slug: string) => `/media/${slug}.webp`;

function Photo({ name, alt, sizes, className = "" }: { name: string; alt: string; sizes: string; className?: string }) {
  return (
    <figure className={`studio-photo ${className}`} data-mask>
      <div className="studio-zoom"><Image src={mediaUrl(name)} alt={alt} fill sizes={sizes} /></div>
    </figure>
  );
}

function DecorIcon({ name, size }: { name: string; size: number }) {
  return <Image src={`/studio-decor/${name}.svg`} width={size} height={size} alt="" unoptimized />;
}

function About() {
  return (
    <section className="studio-section studio-about" id="about" aria-label="About Us" tabIndex={-1}>
      <div className="studio-shell studio-about-grid">
        <div className="studio-about-images">
          <Photo name="cobalt-house" alt={projects[1].alt} sizes="(min-width: 992px) 36vw, 85vw" className="studio-about-primary" />
          <div className="studio-about-overlap">
            <Photo name="riviera-apartment" alt={projects[3].alt} sizes="(min-width: 992px) 30vw, 65vw" />
            <p className="studio-era" data-rise><strong>’60s &amp; ’70s</strong><span>Design roots</span></p>
          </div>
          <div className="studio-about-side" data-rise><span>Built to be lived in</span><span className="studio-about-side-icon"><Arrow direction="diagonal" /></span></div>
        </div>
        <div className="studio-about-copy">
          <Heading label="About Us">The best rooms of the seventies <em>never went out of style.</em></Heading>
          <p className="studio-lead" data-rise="0.2">Retro Interior Company creates rooms with memory, color, and modern comfort. We restore the best ideas of the late sixties and seventies, then make them work beautifully now.</p>
          <div className="studio-about-details">
            <div>
              <ul className="studio-checks" data-rise="0.3">
                <li>Period character and modern comfort</li>
                <li>From first sketch to final styling</li>
              </ul>
              <div data-rise="0.4"><Action href="#process">How We Work</Action></div>
            </div>
            <div className="studio-about-contact" data-rise="0.3">
              <a href={enquiryUrl}><span className="studio-contact-icon"><Arrow direction="diagonal" /></span><span>Have a room in mind?<strong>Start a project</strong></span></a>
              <div><span className="studio-contact-thumb"><Image src={mediaUrl("vignette")} alt="" fill sizes="40px" /></span><span><strong>Retro Interior Co.</strong>Interior Design Studio</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  return (
    <section className="studio-section studio-pale" id="why-choose-us" aria-label="Why Choose Us" tabIndex={-1}>
      <div className="studio-shell studio-why-grid">
        <div>
          <Heading label="Why Choose Us">Period character, <em>made for everyday life.</em></Heading>
          <p className="studio-lead" data-rise="0.2">We draw on the late sixties and seventies and make those ideas work for the way you live today.</p>
          <ul className="studio-why-features">
            {studioApproach.map(({ title, text }, index) => (
              <li key={title} data-rise={index * 0.15}>
                <span className="studio-feature-icon"><DecorIcon name={`icon-why-choose-${index + 1}`} size={24} /></span>
                <div><h3>{title}</h3><p>{text}</p></div>
              </li>
            ))}
          </ul>
        </div>
        <div className="studio-mosaic">
          <div>
            <Photo name="sunset-lounge" alt={projects[0].alt} sizes="(min-width: 992px) 29vw, 53vw" />
            <Photo name="velvet-library" alt={projects[2].alt} sizes="(min-width: 992px) 23vw, 40vw" />
          </div>
          <div>
            <Photo name="studio-74" alt={projects[4].alt} sizes="(min-width: 992px) 34vw, 63vw" />
            <Photo name="vignette" alt="Amber lighting and a vintage telephone on a walnut console" sizes="(min-width: 992px) 18vw, 32vw" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Services({ selectCategory }: { selectCategory: (category: Category) => void }) {
  return (
    <section className="studio-section" id="services" aria-label="Our Services" tabIndex={-1}>
      <div className="studio-shell">
        <div className="studio-split">
          <Heading label="Our Services">Interior design for <em>the way you live.</em></Heading>
          <p data-rise="0.2">From conversation pits to creative studios, we bring the palette, materials, and practical details together.</p>
        </div>
        <div className="studio-service-grid">
          {services.map((service, index) => (
            <a className="studio-card studio-service-card" key={service.category} href="#projects" onClick={() => selectCategory(service.category)} data-rise={index * 0.2}>
              <Photo name={service.image} alt="" sizes="(min-width: 992px) 31vw, (min-width: 576px) 50vw, 100vw" />
              <span className="studio-card-arrow"><Arrow direction="diagonal" /></span>
              <div className="studio-card-copy"><h3>{service.name}</h3><p>{service.description}</p></div>
            </a>
          ))}
        </div>
        <div className="studio-center-action" data-rise="0.3"><Action href={enquiryUrl}>Discuss a Project</Action></div>
      </div>
    </section>
  );
}

function Projects({ category, selectCategory, grid }: {
  category: Category;
  selectCategory: (category: Category) => void;
  grid: React.RefObject<HTMLDivElement | null>;
}) {
  return (
    <section className="studio-section studio-projects" id="projects" aria-label="Latest Projects" tabIndex={-1}>
      <div className="studio-shell">
        <div className="studio-split">
          <Heading label="Latest Projects">Spaces with <em>a point of view.</em></Heading>
          <p data-rise="0.2">Burnt velvet, cobalt lacquer, soft plaster, and rooms that feel unmistakably themselves.</p>
        </div>
        <div className="studio-project-filters" role="group" aria-label="Filter projects">
          {categories.map((choice) => (
            <button type="button" aria-pressed={category === choice} key={choice} onClick={() => selectCategory(choice)}>{choice}</button>
          ))}
        </div>
        <div className="studio-project-grid" ref={grid}>
          {projects.map((project) => (
            <a className="studio-card studio-project-card" href={projectUrl(project.slug)} hidden={category !== "All" && category !== project.category} key={project.slug}>
              <Photo name={project.slug} alt={project.alt} sizes="(min-width: 768px) 48vw, 100vw" />
              <span className="studio-card-arrow"><Arrow direction="diagonal" /></span>
              <div className="studio-card-copy"><p>{project.category}</p><h3>{project.name}</h3></div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessAndSourcing() {
  return (
    <div className="studio-process-band">
      <section className="studio-process studio-shell" id="process" aria-label="How We Work" tabIndex={-1}>
        <div className="studio-split">
          <Heading label="How We Work">From first sketch <em>to final styling.</em></Heading>
          <p data-rise="0.2">We take the room from the first conversation to the final installation, with care for how it will be used every day.</p>
        </div>
        <ol className="studio-process-grid">
          {process.map(([name, text], index) => (
            <li key={name} data-rise={index * 0.15}>
              <DecorIcon name={`icon-how-we-work-${index + 1}`} size={60} />
              <h3>0{index + 1}. {name}</h3><p>{text}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="studio-sourcing studio-shell" id="sourcing" aria-label="Studio sourcing network" tabIndex={-1}>
        <h2 className="sr-only">Studio Sourcing Network</h2>
        <ul className="sr-only">{sourcing.map((item) => <li key={item}>{item}</li>)}</ul>
        <div className="studio-sourcing-window" aria-hidden="true">
          <div className="studio-sourcing-track">
            {[0, 1].map((pass) => (
              <div className="studio-sourcing-group" key={pass}>
                {sourcing.map((item, index) => <div className="studio-sourcing-item" key={item}><span className={`studio-sourcing-mark mark-${index}`} />{item}</div>)}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function ExpertiseIcon({ name }: { name: (typeof expertise)[number]["icon"] }) {
  const paths = {
    planning: <><path d="m2 8 10-5 10 5-10 5L2 8Z" /><path d="m4.8 10.5-2.8 1.4 10 5 10-5-2.8-1.4M4.8 14.5 2 15.9l10 5 10-5-2.8-1.4" /></>,
    materials: <><path d="M21 11.5a9.3 9.3 0 1 0-9.3 9.3h1a1.6 1.6 0 0 0 1.1-2.8 1.7 1.7 0 0 1 1.2-2.9h2.2a3.8 3.8 0 0 0 3.8-3.6Z" /><circle cx="7.1" cy="9" r="1.15" /><circle cx="11" cy="6.5" r="1.15" /><circle cx="15.5" cy="7.9" r="1.15" /><circle cx="6.5" cy="13.5" r="1.15" /></>,
    furniture: <><path d="M6.8 12 5.9 3.7A1.5 1.5 0 0 1 7.4 2h9.2a1.5 1.5 0 0 1 1.5 1.7l-.9 8.3M6.7 16l-1.1 5h2l1.2-5m6.4 0 1.2 5h2l-1.1-5" /><rect x="5.1" y="12" width="13.8" height="4" rx="1.8" /></>,
    lighting: <><path d="M3 16.8h18M4 16.8l.6-2.9A7.3 7.3 0 0 1 12 8a7.3 7.3 0 0 1 7.4 5.9l.6 2.9M10.6 8V5.4h2.8V8M12 5.4V2M9.7 18.1a2.3 2.3 0 0 0 4.6 0" /></>,
  };
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

function Approach() {
  return (
    <section className="studio-section studio-skills" id="skills" aria-label="Our Approach" tabIndex={-1}>
      <div className="studio-shell studio-skills-grid">
        <div className="studio-approach-copy">
          <Heading label="Our Approach">From the floor plan <em>to the finishing details.</em></Heading>
          <p className="studio-lead" data-rise="0.2">We start with the way a room needs to work, then choose materials, furniture, and lighting with the character to suit it.</p>
          <ul className="studio-expertise">
            {expertise.map(({ icon, label: [first, second] }, index) => (
              <li key={icon} data-rise={index * 0.11}>
                <span className="studio-expertise-icon"><ExpertiseIcon name={icon} /></span>
                <span>{first} <br />{second}</span>
              </li>
            ))}
          </ul>
          <div className="studio-expertise-action" data-rise="0.2"><Action href="#services">Explore Our Expertise</Action></div>
        </div>
        <div className="studio-skill-images">
          <Photo name="nightcap-bar" alt={projects[5].alt} sizes="(min-width: 992px) 24vw, 57vw" className="studio-skill-primary" />
          <Photo name="velvet-library" alt={projects[2].alt} sizes="(min-width: 992px) 15vw, 38vw" className="studio-skill-upper" />
          <Photo name="riviera-apartment" alt={projects[3].alt} sizes="(min-width: 992px) 23vw, 60vw" className="studio-skill-lower" />
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const section = useRef<HTMLElement>(null);
  const quote = useRef<HTMLDivElement>(null);
  const dragStart = useRef<number | null>(null);
  const direction = useRef(0);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const slide = testimonials[active];

  useEffect(() => {
    if (!section.current) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.3 });
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      direction.current = 1;
      setActive((index) => (index + 1) % testimonials.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [inView, paused]);

  useEffect(() => {
    if (!quote.current || direction.current === 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tween = gsap.fromTo(quote.current, { x: direction.current * 14 }, {
      x: 0, duration: 0.46, ease: "power2.out", clearProps: "transform",
    });
    return () => { tween.revert(); };
  }, [active]);

  function change(step: number) {
    direction.current = step;
    setActive((index) => (index + step + testimonials.length) % testimonials.length);
  }

  return (
    <section className="studio-testimonials studio-pale" id="testimonials" aria-label="Client Testimonials" tabIndex={-1} ref={section}>
      <Photo name="velvet-library" alt={projects[2].alt} sizes="(min-width: 992px) 50vw, 100vw" className="studio-testimonial-photo" />
      <div className="studio-testimonial-content">
        <div className="studio-testimonial-heading"><Heading label="Client Testimonials">Working with <em>Retro Interior Co.</em></Heading></div>
        <div className="studio-testimonial-slider" onPointerEnter={() => setPaused(true)}
          onPointerLeave={(event) => { if (!event.currentTarget.contains(document.activeElement)) setPaused(false); }}
          onFocus={() => setPaused(true)}
          onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget) && !event.currentTarget.matches(":hover")) setPaused(false); }}>
          <div aria-live={paused ? "polite" : "off"} onPointerDown={(event) => { dragStart.current = event.clientX; }}
            onPointerUp={(event) => {
              if (dragStart.current === null) return;
              const delta = event.clientX - dragStart.current;
              dragStart.current = null;
              if (Math.abs(delta) > 35) change(delta < 0 ? 1 : -1);
            }} onPointerCancel={() => { dragStart.current = null; }}>
            <div ref={quote}>
              <p className="studio-testimonial-rating">
                <span aria-hidden="true">{"★".repeat(slide.rating)}{"☆".repeat(5 - slide.rating)}</span>
                {slide.rating} out of 5
              </p>
              <blockquote>{slide.quote}</blockquote>
              <div className="studio-testimonial-author">
                <span><Image src={mediaUrl("vignette")} alt="" fill sizes="60px" /></span>
                <p><strong>{slide.name}</strong>{slide.project}</p>
              </div>
            </div>
          </div>
          <div className="studio-testimonial-bottom">
            <p>Demo testimonials for layout preview.</p>
            <div className="studio-slider-buttons">
              <button type="button" onClick={() => change(-1)} aria-label="Previous testimonial"><Arrow direction="left" /></button>
              <button type="button" onClick={() => change(1)} aria-label="Next testimonial"><Arrow /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Journal() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<(typeof journal)[number]>(journal[0]);

  function openArticle(article: (typeof journal)[number]) {
    setSelected(article);
    dialog.current?.showModal();
  }

  return (
    <section className="studio-section studio-journal" id="journal" aria-label="Latest News and Blogs" tabIndex={-1}>
      <div className="studio-shell">
        <div className="studio-split">
          <Heading label="Latest News & Blogs">Design notes from <em>our latest projects.</em></Heading>
          <p data-rise="0.2">A closer look at the design choices behind our rooms, from sunken seating to the way we light a library.</p>
        </div>
        <div className="studio-journal-grid">
          {journal.map((article, index) => (
            <article className="studio-post" key={article.title} data-rise={index * 0.2}>
              <Photo name={article.project.slug} alt={article.project.alt} sizes="(min-width: 992px) 31vw, (min-width: 576px) 50vw, 100vw" />
              <h3>{article.title}</h3>
              <button type="button" onClick={() => openArticle(article)} aria-haspopup="dialog" aria-label={`Read more about ${article.title.replace(/\?$/, "")}`}>Read More <Arrow /></button>
            </article>
          ))}
        </div>
        <div className="studio-center-action" data-rise="0.3"><Action href="#projects">Explore Our Projects</Action></div>
      </div>
      <dialog className="studio-article-dialog" ref={dialog} aria-labelledby="studio-article-title" data-lenis-prevent>
        <div className="studio-article-header"><p>Studio Journal</p><button type="button" onClick={() => dialog.current?.close()} autoFocus>Close</button></div>
        <h2 id="studio-article-title">{selected.title}</h2>
        {selected.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <Action href={projectUrl(selected.project.slug)}>View {selected.project.name}</Action>
      </dialog>
    </section>
  );
}

function Footer() {
  return (
    <footer className="studio-footer" id="contact" tabIndex={-1}>
      <div className="studio-shell">
        <div className="studio-footer-top"><Brand /><p>Old soul. New rooms.</p></div>
        <div className="studio-footer-grid">
          <div>
            <h2>Information</h2>
            <ul>{navigation.slice(1).map(([name, href]) => <li key={href}><a href={href}>{name}</a></li>)}<li><a href="#journal">Studio Journal</a></li></ul>
          </div>
          <div>
            <h2>Portfolio</h2>
            <ul>{projects.slice(0, 4).map((project) => <li key={project.slug}><a href={projectUrl(project.slug)}>{project.name}</a></li>)}</ul>
          </div>
          <div>
            <h2>Contact Us</h2>
            <p>Retro Interior Company</p><p>Residential, hospitality, and creative interior design</p>
            <p><a href={enquiryUrl}>Project enquiries <Arrow /></a></p>
          </div>
          <div>
            <h2>Start a Project</h2>
            <p>Have a room with history, or one that needs it? Tell us about your space and the era you love.</p>
            <Action href={enquiryUrl} light>Let’s Talk</Action>
          </div>
        </div>
        <p className="studio-footer-bottom">© 2026 Retro Interior Company. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default function StudioSections() {
  const grid = useRef<HTMLDivElement>(null);
  const [category, setCategory] = useState<Category>("All");

  function selectCategory(next: Category) {
    if (category === next) return;
    const cards = grid.current?.querySelectorAll<HTMLElement>(".studio-project-card");
    if (!cards || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCategory(next);
      return;
    }
    gsap.registerPlugin(Flip);
    const state = Flip.getState(cards);
    flushSync(() => setCategory(next));
    Flip.from(state, {
      duration: 0.44, ease: "power2.inOut", scale: true, prune: true,
      onEnter: (items) => gsap.fromTo(items, { scale: 0.94, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.36, clearProps: "opacity,transform" }),
      onComplete: () => ScrollTrigger.refresh(),
    });
    ScrollTrigger.refresh();
  }

  return (
    <>
      <main className="studio-content" id="main" tabIndex={-1}>
        <About />
        <WhyChooseUs />
        <Services selectCategory={selectCategory} />
        <Projects category={category} selectCategory={selectCategory} grid={grid} />
        <ProcessAndSourcing />
        <Approach />
        <Testimonials />
        <Journal />
      </main>
      <Footer />
    </>
  );
}
