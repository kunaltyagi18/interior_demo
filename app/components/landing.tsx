"use client";

import Image from "next/image";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { categories, enquiryUrl, navigation, perspectives, process, projects, services, studioUrl, type Category } from "../content";
import { setupPageMotion } from "./motion";
import { Action, Arrow, Brand, Heading, ProcessIcon } from "./ui";

const projectUrl = (slug: string) => studioUrl + "/projects/" + slug + "/";

function Header() {
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 960px)");
    const closeOnDesktop = () => { if (desktop.matches) menu.current?.close(); };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <header className="hero-header">
      <div className="shell header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(([name, href]) => <a key={href} href={href}>{name}</a>)}
        </nav>
        <div className="header-cta"><Action href={enquiryUrl}>Get In Touch</Action></div>
        <button type="button" className="menu-toggle" aria-label="Open menu" aria-haspopup="dialog" aria-controls="site-menu" onClick={() => menu.current?.showModal()}><span /><span /><span /></button>
        <dialog id="site-menu" className="mobile-menu" ref={menu} aria-label="Site menu" data-lenis-prevent>
          <div className="flex items-center justify-between gap-4"><Brand /><button type="button" className="menu-close" autoFocus onClick={() => menu.current?.close()}>Close</button></div>
          <nav aria-label="Mobile navigation">
            {navigation.map(([name, href]) => <a key={href} href={href} onClick={() => menu.current?.close()}>{name}</a>)}
          </nav>
          <Action href={enquiryUrl}>Get In Touch</Action>
        </dialog>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title" tabIndex={-1}>
      <div className="loader" hidden aria-hidden="true">
        <div className="loader-content">
          <span className="checker" />
          <div className="rotary-wrap">
            <div className="rotary"><span className="rotary-holes" /><span className="rotary-center" /></div>
            <span className="rotary-stop" />
          </div>
          <p className="loader-brand">Retro Interior Co.</p>
          <p className="loader-label">Dialing it in<span>.</span><span>.</span><span>.</span></p>
          <p className="loader-percent">0%</p>
          <div className="loader-track"><div className="loader-fill" /></div>
          <span className="checker" />
        </div>
      </div>
      <div className="hero-scene">
        <div className="hero-media">
          <Image priority fill src="/media/hero-poster.webp" alt="Sunlit retro living room with a sunken orange sofa and walnut paneling" sizes="100vw" />
          <canvas className="hero-canvas" aria-hidden="true" />
        </div>
        <Header />
        <div className="hero-inner shell">
          <p className="hero-detail eyebrow"><span>Interior Design Studio</span></p>
          <h1 id="hero-title">
            <span className="hero-line"><span>Old soul.</span></span>
            <span className="hero-line"><span>New rooms.</span></span>
          </h1>
          <p className="hero-description hero-detail"><span>Rooms with memory, color, and modern comfort.</span></p>
          <div className="hero-actions flex flex-wrap gap-4">
            <Action href="#about">Explore the Studio</Action>
            <Action href="#projects" light>View Projects</Action>
          </div>
        </div>
        <a className="hero-scroll" href="#about">
          <span aria-hidden="true">↓</span> Scroll to explore
        </a>
      </div>
    </section>
  );
}

function Perspectives() {
  const [active, setActive] = useState(0);
  const panel = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLDivElement>(null);
  const changed = useRef(false);
  const slide = perspectives[active];

  useEffect(() => {
    if (!changed.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timeline = gsap.timeline()
      .fromTo(photo.current, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.62, ease: "power3.out" }, 0)
      .fromTo(panel.current, { x: 22, opacity: 0 }, { x: 0, opacity: 1, duration: 0.48, ease: "power2.out", clearProps: "transform,opacity" }, 0.08);
    return () => { timeline.revert(); };
  }, [active]);

  function change(step: number) {
    changed.current = true;
    setActive((current) => (current + step + perspectives.length) % perspectives.length);
  }

  return (
    <section className="perspectives" aria-label="Studio perspective">
      <div className="perspective-media" data-mask>
        <div className="absolute inset-0" ref={photo}>
          <Image key={slide.image} src={`/media/${slide.image}.webp`} fill sizes="(min-width: 900px) 50vw, 100vw" alt={slide.alt} />
        </div>
      </div>
      <div className="perspective-body">
        <Heading label="Studio Perspective">The character stays. <em>Life moves in.</em></Heading>
        <div className="perspective-quote" aria-live="polite" ref={panel}>
          <blockquote>{slide.quote}</blockquote>
          <p>{slide.caption} <span>· Retro Interior Co.</span></p>
        </div>
        <div className="perspective-controls">
          <button type="button" onClick={() => change(-1)} aria-label="Previous studio perspective"><Arrow direction="left" /></button>
          <button type="button" onClick={() => change(1)} aria-label="Next studio perspective"><Arrow /></button>
        </div>
      </div>
    </section>
  );
}

export default function Landing() {
  const root = useRef<HTMLDivElement>(null);
  const gallery = useRef<HTMLDivElement>(null);
  const [category, setCategory] = useState<Category>("All");

  useEffect(() => {
    if (root.current) return setupPageMotion(root.current);
  }, []);

  function selectCategory(next: Category) {
    if (category === next) return;
    const nodes = gallery.current?.querySelectorAll<HTMLElement>(".project-card");
    if (!nodes || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCategory(next);
      return;
    }
    gsap.registerPlugin(Flip);
    const state = Flip.getState(nodes);
    flushSync(() => setCategory(next));
    Flip.from(state, {
      duration: 0.53, ease: "power2.inOut", scale: true, prune: true,
      onEnter: (items) => gsap.fromTo(items, { scale: 0.95, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, clearProps: "opacity,transform" }),
      onComplete: () => ScrollTrigger.refresh(),
    });
    ScrollTrigger.refresh();
  }

  return (
    <div ref={root}>
      <a className="skip-link" href="#main">Skip to content</a>
      <Hero />
      <main id="main" tabIndex={-1}>
        <section className="section about" id="about" aria-label="About us" tabIndex={-1}>
          <div className="shell about-grid">
            <div className="about-collage">
              <figure className="about-large shine" data-mask>
                <Image src="/media/cobalt-house.webp" alt={projects[1].alt} fill sizes="(min-width: 900px) 38vw, 85vw" />
              </figure>
              <figure className="about-small shine" data-mask>
                <Image src="/media/riviera-apartment.webp" alt={projects[3].alt} fill sizes="(min-width: 900px) 30vw, 65vw" />
              </figure>
              <span className="about-dots" aria-hidden="true" />
            </div>
            <div className="about-copy">
              <Heading label="About Us">The best rooms of the seventies <em>never went out of style.</em></Heading>
              <div className="about-body" data-rise>
                <p>Retro Interior Company creates rooms with memory, color, and modern comfort. We restore the best ideas of the late sixties and seventies, then make them work beautifully now.</p>
                <ul className="about-list">
                  <li>Period character and modern comfort</li>
                  <li>From first sketch to final styling</li>
                </ul>
                <Action href="#process">How We Work</Action>
              </div>
            </div>
          </div>
        </section>

        <section className="section services" id="services" aria-label="Services" tabIndex={-1}>
          <div className="shell">
            <div className="section-split">
              <Heading label="Our Services">Interior design for <em>the way you live.</em></Heading>
              <p data-rise>From conversation pits to creative studios, we bring the palette, materials, and practical details together.</p>
            </div>
            <div className="service-grid grid gap-6">
              {services.map((service, index) => (
                <a className="image-card service-card shine" href="#projects" key={service.category} onClick={() => selectCategory(service.category)} data-rise={index * 0.09}>
                  <div className="image-card-media" data-mask><Image src={`/media/${service.image}.webp`} alt="" fill sizes="(min-width: 900px) 31vw, (min-width: 620px) 50vw, 100vw" /></div>
                  <span className="round-arrow"><Arrow direction="diagonal" /></span>
                  <div className="image-card-copy"><h3>{service.name}</h3><p>{service.description}</p></div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="section project-section" id="projects" aria-label="Projects" tabIndex={-1}>
          <div className="shell">
            <div className="section-split">
              <Heading label="Selected Projects">Spaces with <em>a point of view.</em></Heading>
              <p data-rise>Burnt velvet, cobalt lacquer, soft plaster, and rooms that feel unmistakably themselves.</p>
            </div>
            <div className="project-filters" role="group" aria-label="Filter projects">
              {categories.map((choice) => (
                <button type="button" aria-pressed={category === choice} key={choice} onClick={() => selectCategory(choice)}>{choice}</button>
              ))}
            </div>
            <div className="project-grid grid gap-6" ref={gallery}>
              {projects.map((project) => (
                <a className="image-card project-card shine" href={projectUrl(project.slug)} hidden={category !== "All" && category !== project.category} key={project.slug}>
                  <div className="image-card-media" data-mask><Image src={`/media/${project.slug}.webp`} alt={project.alt} fill sizes="(min-width: 700px) 48vw, 100vw" /></div>
                  <span className="round-arrow"><Arrow direction="diagonal" /></span>
                  <div className="image-card-copy"><p>{project.category}</p><h3>{project.name}</h3></div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="section process-section" id="process" aria-label="How we work" tabIndex={-1}>
          <div className="shell">
            <div className="section-split">
              <Heading label="How We Work">From first sketch <em>to final styling.</em></Heading>
              <p data-rise>We take the room from the first conversation to the final installation, with care for how it will be used every day.</p>
            </div>
            <ol className="process-grid grid gap-7">
              {process.map(([name, text], index) => (
                <li key={name} data-rise={index * 0.1}>
                  <ProcessIcon index={index} />
                  <h3>0{index + 1}. {name}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <Perspectives />

        <section className="section contact-section" id="contact" aria-label="Contact" tabIndex={-1}>
          <div className="contact-photo" aria-hidden="true"><div data-parallax><Image src="/media/sunset-lounge.webp" fill alt="" sizes="100vw" /></div></div>
          <div className="shell contact-inner">
            <Heading label="Start a Project">Have a room with history, <em>or one that needs it?</em></Heading>
            <div data-rise><Action href={enquiryUrl}>Let’s Talk</Action></div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="shell">
          <div className="footer-top"><Brand /><p>Old soul. New rooms.</p></div>
          <div className="footer-grid">
            <div><h2>Information</h2><ul>{navigation.slice(1).map(([name, href]) => <li key={href}><a href={href}>{name}</a></li>)}</ul></div>
            <div><h2>Portfolio</h2><ul>{projects.slice(0, 4).map((project) => <li key={project.slug}><a href={projectUrl(project.slug)}>{project.name}</a></li>)}</ul></div>
            <div><h2>Our Studio</h2><p>Interior design for residential, hospitality, and creative spaces.</p></div>
            <div><h2>Enquiries</h2><p>Tell us about your space and the era you love.</p><Action href={enquiryUrl}>Start a Project</Action></div>
          </div>
          <p className="footer-bottom">© 2026 Retro Interior Company. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
