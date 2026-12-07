"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { enquiryUrl, navigation } from "../content";
import { setupPageMotion } from "./motion";
import StudioSections from "./studio-sections";
import { Action, Brand } from "./ui";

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

type HeroPoster = { src: string; alt: string };

function Hero({ poster }: { poster: HeroPoster }) {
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
          <Image priority fill src={poster.src} alt={poster.alt} sizes="100vw" />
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

export default function Landing({ heroPoster }: { heroPoster: HeroPoster }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (root.current) return setupPageMotion(root.current);
  }, []);

  return (
    <div ref={root}>
      <a className="skip-link" href="#main">Skip to content</a>
      <Hero poster={heroPoster} />
      <StudioSections />
    </div>
  );
}
