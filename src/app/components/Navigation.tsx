"use client";

import Image from "next/image";
import { useRef, useState } from "react";

const links = [
  { href: "#empreendimento", label: "Empreendimento" },
  { href: "#video", label: "Vídeo" },
  { href: "#lazer", label: "Lazer" },
  { href: "#galeria", label: "Galeria" },
  { href: "#condicoes", label: "Condições" },
  { href: "#masterplan", label: "Masterplan" },
  { href: "#localizacao", label: "Localização" },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (isOpen && event.key === "Escape") {
          closeMenu();
          toggle.current?.focus();
        }
      }}
    >
      <div className="site-header-inner">
        <a className="site-logo" href="#inicio" aria-label="Edy Mafra, início" onClick={closeMenu}>
          <Image src="/images/logo-edy-mafra.png" alt="" width={680} height={402} preload />
        </a>

        <nav className="site-nav" aria-label="Navegação principal">
          {links.map(({ href, label }) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <a className="button button-primary site-header-cta" href="#agendar">
          Agendar visita
        </a>

        <button
          ref={toggle}
          className="nav-toggle"
          type="button"
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={isOpen}
          aria-controls="site-mobile-menu"
          onClick={() => setIsOpen((open) => !open)}
        >
          <span aria-hidden="true">{isOpen ? "×" : "☰"}</span>
        </button>
      </div>

      <nav
        className="nav-drawer"
        id="site-mobile-menu"
        aria-label="Navegação principal no celular"
        hidden={!isOpen}
      >
        {links.map(({ href, label }) => (
          <a key={href} href={href} onClick={closeMenu}>
            {label}
          </a>
        ))}
        <a className="button button-primary nav-drawer-cta" href="#agendar" onClick={closeMenu}>
          Agendar visita
        </a>
      </nav>
    </header>
  );
}
