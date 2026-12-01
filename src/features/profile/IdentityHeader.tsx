'use client';

interface IdentityHeaderProps {
  streakDays: number;
  completedLessons: number;
}

/** Profile title with two plain facts. No XP levels, no invented week plan. */
export default function IdentityHeader({ streakDays, completedLessons }: IdentityHeaderProps) {
  return (
    <header className="flex flex-col gap-2 border-b border-is-bg-border pb-6">
      <h1 className="font-[family-name:var(--font-is-serif)] text-4xl sm:text-5xl text-is-text-primary leading-tight">
        Profil
      </h1>
      <p className="font-[family-name:var(--font-is-mono)] text-sm text-is-text-secondary tabular-nums">
        {completedLessons} {completedLessons === 1 ? 'Lektion' : 'Lektionen'} · Serie {streakDays}{' '}
        {streakDays === 1 ? 'Tag' : 'Tage'}
      </p>
    </header>
  );
}
