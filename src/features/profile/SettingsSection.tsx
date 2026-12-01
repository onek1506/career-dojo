'use client';

import { useStore } from '@/lib/store';
import { InstallInstructions, useInstallMode } from '@/features/landing/InstallHint';

// Only settings that actually do something. Removed in the redesign: language
// (the app is German only), push notifications (never implemented), learning
// time and track (leftovers of the old onboarding), and a reset that duplicated
// "Daten auf diesem Gerät löschen" in the data section.


export default function SettingsSection() {
  const { progress, update } = useStore();
  // Ignores the landing-page dismissal: here the user is looking for it.
  const install = useInstallMode({ respectDismiss: false });

  const setTheme = (theme: 'dark' | 'light') => {
    update({ theme });
    if (theme === 'light') document.documentElement.setAttribute('data-theme', 'light');
    else document.documentElement.removeAttribute('data-theme');
  };

  const toggleSound = () => {
    const next = !progress.soundEnabled;
    update({ soundEnabled: next });
    try {
      window.localStorage.setItem('career-dojo-sound', next ? 'on' : 'off');
    } catch {
      /* ignore */
    }
  };


  return (
    <section className="flex flex-col">
      <h2 className="font-[family-name:var(--font-is-serif)] text-2xl text-is-text-primary pb-3">Einstellungen</h2>

      <Row label="Darstellung">
        <SegmentedToggle
          options={[
            { value: 'dark', label: 'Dunkel' },
            { value: 'light', label: 'Hell' },
          ]}
          value={progress.theme ?? 'dark'}
          onChange={(v) => setTheme(v as 'dark' | 'light')}
        />
      </Row>
      <Row label="Töne" hint="Kurze Klänge bei Antworten">
        <Toggle on={progress.soundEnabled} onClick={toggleSound} label="Töne" />
      </Row>
      {install.mode !== 'none' && (
        <Row label="Als App nutzen" hint="Startet ohne Browserleiste, direkt vom Home-Bildschirm">
          <span className="font-[family-name:var(--font-is-sans)] text-sm text-is-text-secondary text-right block">
            <InstallInstructions mode={install.mode} install={install.install} />
          </span>
        </Row>
      )}
    </section>
  );
}

function Row({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3 py-4 border-t border-is-bg-border">
      <div className="flex flex-col gap-0.5 flex-1 min-w-0">
        <span className="font-[family-name:var(--font-is-sans)] text-sm text-is-text-primary">{label}</span>
        {hint && <span className="font-[family-name:var(--font-is-sans)] text-xs text-is-text-muted">{hint}</span>}
      </div>
      <div className="shrink-0 max-w-[55%]">{children}</div>
    </div>
  );
}

function Toggle({ on, onClick, label }: { on: boolean; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onClick}
      className={[
        'w-11 h-6 rounded-full relative transition-colors duration-200 min-w-[44px] min-h-[24px]',
        on ? 'bg-is-text-primary' : 'bg-is-bg-border',
      ].join(' ')}
    >
      <span
        className="absolute top-0.5 w-5 h-5 bg-is-bg-primary rounded-full transition-all duration-200"
        style={{ left: on ? 'calc(100% - 22px)' : '2px' }}
      />
    </button>
  );
}

function SegmentedToggle({
  options,
  value,
  onChange,
}: {
  options: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex gap-1 rounded-md bg-is-bg-border p-0.5">
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={[
              'font-[family-name:var(--font-is-sans)] text-xs px-3 py-1.5 rounded transition-colors duration-200 min-h-[32px]',
              active ? 'bg-is-text-primary text-is-bg-primary' : 'text-is-text-secondary hover:text-is-text-primary',
            ].join(' ')}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
