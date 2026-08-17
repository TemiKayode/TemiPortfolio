import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react';
import { ModeToggle } from './mode-toggle';

const navItems = [
  { href: '#about', label: './about' },
  { href: '#experience', label: './experience' },
  { href: '#projects', label: './projects' },
  { href: '#contact', label: './contact' },
];

const socialLinks = [
  { href: 'https://github.com/TemiKayode', label: 'GitHub', icon: Github },
  { href: 'https://www.linkedin.com/in/temitayo-kayode/', label: 'LinkedIn', icon: Linkedin },
  { href: 'mailto:temitayokayode5@gmail.com', label: 'Email', icon: Mail },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 border-b transition-colors duration-300 ${
        isScrolled ? 'bg-background/90 backdrop-blur-md border-border' : 'bg-background/60 backdrop-blur-sm border-transparent'
      }`}
    >
      <nav className="container mx-auto px-6 py-3.5">
        <div className="flex items-center justify-between">
          <a
            href="#"
            className="font-mono text-sm text-foreground flex items-center gap-1.5"
          >
            <span className="text-primary">temi@portfolio</span>
            <span className="text-muted-foreground">:~$</span>
            <span className="cursor-caret" aria-hidden="true" />
          </a>

          <div className="hidden md:flex items-center gap-7">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-mono text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith('http') ? '_blank' : undefined}
                rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={social.label}
                className="rounded border border-border text-foreground p-2 transition-colors hover:border-primary hover:text-primary"
              >
                <social.icon size={17} />
              </a>
            ))}
            <ModeToggle />
          </div>

          <button
            className="md:hidden rounded border border-border text-foreground p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-background border-t border-border shadow-lg">
            <div className="px-6 py-6 space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="block font-mono text-sm text-foreground hover:text-primary transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith('http') ? '_blank' : undefined}
                    rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    aria-label={social.label}
                    className="rounded border border-border text-foreground p-2 hover:border-primary hover:text-primary transition-colors"
                  >
                    <social.icon size={18} />
                  </a>
                ))}
                <ModeToggle />
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
