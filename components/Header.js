'use client';

import { useState } from 'react';

const links = [['features', 'Features'], ['workflow', 'How it works'], ['why-nirogi', 'Why Nirogi'], ['pricing', 'Pricing']];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header>
      <div className="container nav">
        <a className="brand" href="#top" aria-label="Nirogi home"><img src="/logo.png" alt="Nirogi" width="600" height="222" /></a>
        <nav className={open ? 'navlinks open' : 'navlinks'} aria-label="Main navigation">
          <a href="https://inocyte.com/">About Us</a>
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <a className="btn" href="#demo">Book a demo <span>↗</span></a>
        <button className="menu" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>☰</button>
      </div>
    </header>
  );
}
