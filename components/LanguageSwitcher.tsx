"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeNames, locales, localizedPath } from "@/lib/i18n";

export function LanguageSwitcher() {
  const pathname = usePathname() || "/";

  return (
    <div className="language-switcher">
      <button className="language-trigger" type="button" aria-haspopup="true" aria-expanded="false">
        Language <span aria-hidden="true">⌄</span>
      </button>
      <div className="language-menu" role="menu" aria-label="Language options">
        {locales.map((locale) => (
          <Link key={locale} href={localizedPath(pathname, locale)} role="menuitem">
            <span>{locale.toUpperCase()}</span>
            <strong>{localeNames[locale]}</strong>
          </Link>
        ))}
      </div>
    </div>
  );
}
