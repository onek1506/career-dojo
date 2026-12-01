import type { Belt } from '@/features/progress/lib/belts';

/** The belt as a plain colored strip (no icon). Black gets a gold edge so it stays visible on dark. */
export default function BeltStrip({ belt, className = '' }: { belt: Belt; className?: string }) {
  return (
    <span
      aria-hidden
      className={`inline-block h-2 w-12 rounded-full ${className}`}
      style={{
        background: belt.color,
        boxShadow: belt.id === 'schwarz' ? 'inset 0 0 0 1px #D4AF37' : undefined,
      }}
    />
  );
}
