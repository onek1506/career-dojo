'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export type BottomNavTab = 'home' | 'course' | 'stats' | 'profile';

interface TabConfig {
  id: BottomNavTab;
  label: string;
  route: string;
  // Additional path prefixes that should also light this tab up.
  matchPrefixes?: string[];
}

const TABS: TabConfig[] = [
  { id: 'home', label: 'Home', route: '/home' },
  { id: 'course', label: 'Kurs', route: '/course', matchPrefixes: ['/skill-tree'] },
  { id: 'stats', label: 'Fortschritt', route: '/stats' },
  { id: 'profile', label: 'Profil', route: '/profile' },
];

function isTabActive(tab: TabConfig, pathname: string): boolean {
  if (pathname === tab.route) return true;
  if (pathname.startsWith(`${tab.route}/`)) return true;
  return tab.matchPrefixes?.some((p) => pathname === p || pathname.startsWith(`${p}/`)) ?? false;
}

export default function BottomNav() {
  const pathname = usePathname() ?? '';

  return (
    <nav
      className="fixed bottom-0 inset-x-0 z-40 border-t border-is-bg-border"
      style={{
        background: 'var(--is-bg-primary)',
        paddingBottom: 'env(safe-area-inset-bottom)',
      }}
      aria-label="Hauptnavigation"
    >
      <ul className="grid grid-cols-4 max-w-md mx-auto">
        {TABS.map((tab) => {
          const isActive = isTabActive(tab, pathname);
          return (
            <li key={tab.id}>
              <Link
                href={tab.route}
                className={[
                  'flex items-center justify-center py-2 min-h-[52px]',
                  'transition-colors duration-200',
                  isActive ? 'text-is-text-primary' : 'text-is-text-muted hover:text-is-text-secondary',
                ].join(' ')}
                aria-current={isActive ? 'page' : undefined}
              >
                <span className={`font-[family-name:var(--font-is-sans)] text-sm ${isActive ? "underline underline-offset-8" : ""}`}>
                  {tab.label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
