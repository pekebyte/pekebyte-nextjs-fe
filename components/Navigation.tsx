'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, Sun, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import LanguageSwitch from "@/components/LanguageSwitch";
import { Locale, getLocalizedPath, getPathWithoutLocale } from "@/lib/i18n";
import { getTranslations } from "@/lib/translations";

const Navigation = ({ locale }: { locale: Locale }) => {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const menuButton = useRef<HTMLButtonElement>(null);
  const t = getTranslations(locale);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as "light" | "dark" | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle("dark", savedTheme === "dark");
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark");
  };

  const navLinks = [
    { path: "/", label: t.nav.home },
    { path: "/#services", label: t.nav.services },
    { path: "/about", label: t.nav.about },
    { path: "/audit", label: t.nav.audit },
    { path: "/portfolio", label: t.nav.portfolio },
    ...(locale === 'en' ? [] : [{ path: "/tutorials", label: t.nav.tutorials }]),
    { path: "/contact", label: t.nav.contact },
  ];

  const pathWithoutLocale = getPathWithoutLocale(pathname);
  const localizedHref = (path: string) => path === "/#services"
    ? `${getLocalizedPath("/", locale)}#services`
    : getLocalizedPath(path, locale);
  const isActive = (path: string) => pathWithoutLocale === path;

  return (
    <nav aria-label={t.nav.toggleMenu} onKeyDown={(event) => {
      if (event.key === "Escape" && isMenuOpen) {
        setIsMenuOpen(false);
        menuButton.current?.focus();
      }
    }} className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="site-shell">
        <div className="flex items-center justify-between h-16">
          <Link href={getLocalizedPath("/", locale)} className="flex items-center gap-2 group">
            <Image src="/pekebyteicon.svg" alt="Pekebyte" width={32} height={32} className="h-8 w-8" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={localizedHref(link.path)}
                aria-current={isActive(link.path) ? "page" : undefined}
                className={`inline-flex min-h-11 items-center rounded-md px-1 text-sm font-medium transition-colors motion-reduce:transition-none ${
                  isActive(link.path) ? "text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}

            <LanguageSwitch locale={locale} />

            <Button
              variant="ghost"
              size="icon"
              aria-label={t.nav.toggleTheme}
              onClick={toggleTheme}
              className="h-11 w-11 rounded-full cursor-pointer"
            >
              {theme === "light" ? (
                <Moon className="h-5 w-5" />
              ) : (
                <Sun className="h-5 w-5" />
              )}
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <LanguageSwitch locale={locale} />
            <Button
              variant="ghost"
              size="icon"
              aria-label={t.nav.toggleTheme}
              onClick={toggleTheme}
              className="h-11 w-11 rounded-full"
            >
              {theme === "light" ? (
                <Moon className="h-5 w-5" />
              ) : (
                <Sun className="h-5 w-5" />
              )}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              ref={menuButton}
              className="h-11 w-11"
              aria-label={t.nav.toggleMenu}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div id="mobile-navigation" className="lg:hidden max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border py-3 design-reveal">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={localizedHref(link.path)}
                onClick={() => setIsMenuOpen(false)}
                className={`block rounded-md px-3 py-3 text-sm font-medium transition-colors motion-reduce:transition-none ${
                  isActive(link.path)
                    ? "text-primary"
                    : "text-foreground/70 hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;