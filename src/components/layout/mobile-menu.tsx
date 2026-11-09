"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { useI18n } from "@/i18n/i18n-provider";
import { LanguageSwitcher } from "@/i18n/language-switcher";

import { getNavLinks } from "./nav-links";
import { SearchForm } from "./search-form";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const { t, routes } = useI18n();
  const navLinks = getNavLinks(routes, t.header.nav);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="inline-flex size-10 items-center justify-center rounded-[10px] hover:bg-muted"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? t.header.closeMenu : t.header.openMenu}
      >
        {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
      </button>

      {open && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full animate-fade-in border-b border-border bg-background px-4 pt-4 pb-6 shadow-lg"
        >
          <SearchForm onSubmitted={close} />
          <LanguageSwitcher className="mt-3 sm:hidden" />
          <nav aria-label={t.header.mainNav} className="mt-4">
            <ul className="flex flex-col">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={close}
                    className="block rounded-lg px-3 py-3 font-medium hover:bg-muted"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </div>
  );
}
