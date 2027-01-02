'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from './Logo';

const links = [
  { href: '/how-to-get-a-six-pack/', label: 'Six pack guide' },
  { href: '/calculators/', label: 'Calculators' },
  { href: '/workout-planner/', label: 'Planner' },
  { href: '/workouts/', label: 'Workouts' },
  { href: '/articles/', label: 'Articles' },
  { href: '/supplement-prices/', label: 'Prices' },
  { href: '/gym-finder/', label: 'Gym finder' },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href) => `${pathname}/`.replace('//', '/').startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b-2 border-ink bg-white print:hidden">
      <div className="wrap flex h-16 items-center justify-between">
        <Link href="/" aria-label="6Pack NZ home">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden h-full gap-7 lg:flex">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={isActive(href) ? 'page' : undefined}
              className={`-mb-0.5 flex items-center border-b-4 pt-1 font-medium hover:text-primary-700 ${
                isActive(href) ? 'border-primary-600' : 'border-transparent'
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="-mr-2 px-2 py-3 font-semibold lg:hidden"
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Main"
        className={`absolute inset-x-0 top-full border-b-2 border-ink bg-white lg:hidden ${open ? '' : 'hidden'}`}
      >
        <ul className="wrap divide-y divide-gray-200 border-t border-gray-200">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                onClick={() => setOpen(false)}
                aria-current={isActive(href) ? 'page' : undefined}
                className={`display block py-4 text-3xl ${isActive(href) ? 'text-primary-600' : ''}`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
