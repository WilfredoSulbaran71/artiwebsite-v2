import React, { useState } from 'react';
import Logo from './Logo';
import { Menu, X, Shield, MessageSquare, Database } from 'lucide-react';

interface HeaderProps {
  onOpenAdmin: () => void;
  onOpenBrief: (type: 'web' | 'auto') => void;
}

export default function Header({ onOpenAdmin, onOpenBrief }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Servicios', href: '#servicios' },
    { name: 'Nosotros', href: '#sobre' },
    { name: 'SaaS', href: '#saas' },
    { name: 'Hosting', href: '#hosting' },
    { name: 'Preguntas', href: '#faq' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-brand-bg/80 backdrop-blur-xl border-b border-brand-border transition-colors">
      <div className="max-w-[1140px] mx-auto px-6 h-18 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <a href="#" className="flex items-center gap-2.5 group">
          <Logo size={42} />
          <div className="flex flex-col">
            <span className="font-display text-base font-extrabold text-white tracking-wider">
              Artiwebsite
            </span>
            <span className="text-[9px] font-mono font-medium text-acc-teal-bright tracking-widest uppercase">
              Wilfredo Sulbarán
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <li key={link.name}>
              <a
                href={link.href}
                className="text-neutral-400 hover:text-acc-blue text-xs font-semibold tracking-wide transition-colors"
               >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Action Buttons */}
        <div className="hidden md:flex items-center gap-3">
          {/* Admin bypass button */}
          <button
            onClick={onOpenAdmin}
            className="p-2 text-neutral-500 hover:text-acc-teal-bright bg-brand-card/50 hover:bg-brand-card border border-brand-border rounded-xl transition-all"
            title="Panel de Leads (Privado)"
            id="admin-dashboard-trigger"
          >
            <Database size={14} />
          </button>
          
          <a
            href="#contacto"
            className="px-5 py-2.5 bg-brand-card border border-brand-border hover:border-sh-grey-2 text-acc-teal-bright hover:text-white text-xs font-display font-extrabold rounded-full transition-colors"
          >
            Contacto
          </a>
          <a
            href="https://wa.me/584242508843?text=Hola%2C%20le%20escribo%20desde%20Artiwebsite%20porque%20me%20interesa%20conocer%20m%C3%A1s%20sobre%20sus%20soluciones%20digitales."
            target="_blank"
            rel="noreferrer"
            className="bg-[#25D366] hover:bg-[#1eb558] text-white px-5 py-2.5 rounded-full text-xs font-display font-extrabold inline-flex items-center gap-1.5 transition-all shadow-md shadow-[#25D366]/10"
          >
            💬 WhatsApp
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 text-neutral-400 hover:text-white rounded-lg hover:bg-brand-card transition-colors"
          id="mobile-menu-toggle"
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu Panel */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-brand-bg border-b border-brand-border py-6 px-6 animate-fadeIn">
          <ul className="flex flex-col gap-4 mb-6">
            {navLinks.map(link => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-neutral-300 hover:text-acc-blue text-sm font-semibold py-1.5 transition-colors"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
          
          <div className="flex flex-col gap-3">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenAdmin();
              }}
              className="w-full py-2.5 bg-brand-card border border-brand-border text-neutral-400 hover:text-acc-teal-bright text-xs font-bold rounded-xl flex items-center justify-center gap-1.5"
              id="mobile-admin-dashboard-btn"
            >
              <Database size={13} /> Panel de Leads (Privado)
            </button>
            <a
              href="#contacto"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full py-2.5 bg-brand-card border border-brand-border text-center text-acc-teal-bright text-xs font-display font-medium rounded-xl"
            >
              Escribir Consulta
            </a>
            <a
              href="https://wa.me/584242508843?text=Hola%2C%20le%20escribo%20desde%20Artiwebsite..."
              target="_blank"
              rel="noreferrer"
              className="w-full py-2.5 bg-[#25D366] hover:bg-[#1eb558] text-white text-center text-xs font-display font-bold rounded-xl flex items-center justify-center gap-1.5"
            >
              💬 WhatsApp directo
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
