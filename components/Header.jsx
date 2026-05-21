import Link from 'next/link';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { clinicInfo } from '../data/clinicData';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Services' },
  { href: '/doctors', label: 'Doctors' },
  { href: '/testimonials', label: 'Testimonials' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const { pathname } = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-clinic-700">
        Skip to content
      </a>
      <nav className="container-page flex min-h-20 items-center justify-between px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <Link href="/" className="focus-ring flex items-center gap-3 rounded-lg" onClick={() => setIsOpen(false)}>
          <span className="grid h-11 w-11 place-items-center rounded-full bg-clinic-600 text-lg font-black text-white">BS</span>
          <span>
            {/* Replace clinic name in data/clinicData.js */}
            <span className="block text-base font-bold text-slate-950 dark:text-white">{clinicInfo.name}</span>
            <span className="block text-xs font-medium text-clinic-600 dark:text-clinic-100">Family Dental Care</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`focus-ring rounded-full px-4 py-2 text-sm font-semibold transition ${
                  active
                    ? 'bg-clinic-50 text-clinic-700 dark:bg-clinic-900 dark:text-white'
                    : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900'
                }`}
                aria-current={active ? 'page' : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsDark((value) => !value)}
            className="focus-ring hidden rounded-full border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-100 sm:inline-flex"
            aria-label="Toggle dark mode"
          >
            {isDark ? 'Light' : 'Dark'}
          </button>
          <Link href="/contact" className="focus-ring hidden rounded-full bg-clinic-600 px-5 py-2.5 text-sm font-bold text-white shadow-soft transition hover:bg-clinic-700 md:inline-flex">
            Book Appointment
          </Link>
          <button
            type="button"
            className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-slate-800 dark:border-slate-700 dark:text-white lg:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
            onClick={() => setIsOpen((value) => !value)}
          >
            <span aria-hidden="true" className="text-2xl leading-none">{isOpen ? 'x' : '='}</span>
          </button>
        </div>
      </nav>

      {isOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 dark:border-slate-800 dark:bg-slate-950 lg:hidden">
          <div className="container-page grid gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`focus-ring rounded-xl px-4 py-3 text-base font-semibold ${
                  pathname === item.href ? 'bg-clinic-50 text-clinic-700 dark:bg-clinic-900 dark:text-white' : 'text-slate-700 dark:text-slate-200'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
