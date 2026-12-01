"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { defaultPath, isLocale, localeNames, locales, localizedPath, type Locale } from "@/lib/i18n";

export function LanguageSwitcher() {
  const pathname = usePathname() || "/";
  const activeLocale = pathname.split("/").filter(Boolean)[0];
  const currentLabel = isLocale(activeLocale) ? activeLocale.toUpperCase() : "EN";
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const languageItems: { code: "en" | Locale; label: string; href: string }[] = [
    { code: "en", label: "English", href: defaultPath(pathname) },
    ...locales.map((locale) => ({ code: locale, label: localeNames[locale], href: localizedPath(pathname, locale) })),
  ];

  return (
    <div className={open ? "language-switcher open" : "language-switcher"} onMouseLeave={() => setOpen(false)}>
      <button className="language-trigger" type="button" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
        <span>{currentLabel}</span><span className="language-trigger-text">Language</span><span aria-hidden="true">⌄</span>
      </button>
      <div className="language-menu" role="menu" aria-label="Language options">
        {languageItems.map((item) => (
          <Link key={item.code} href={item.href} role="menuitem" prefetch onClick={close}>
            <span>{item.code.toUpperCase()}</span>
            <strong>{item.label}</strong>
          </Link>
        ))}
      </div>
    </div>
  );
}
