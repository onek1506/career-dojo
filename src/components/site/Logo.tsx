// The Career Dojo wordmark: name in Instrument Serif plus a small gold square
// (a rank stripe), the same mark as the app icon. Always links to "/", which
// is a full page load on purpose: the root routing script then sends returning
// learners to /home and newcomers to the landing page.

const serif = 'font-[family-name:var(--font-is-serif)]';

export function LogoMark({ size = 10 }: { size?: number }) {
  return <span aria-hidden className="inline-block bg-is-gold" style={{ width: size, height: size }} />;
}

export default function Logo({ className = '' }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-html-link-for-pages -- full load runs the routing script
    <a
      href="/"
      aria-label="Career Dojo, zur Startseite"
      className={`${serif} inline-flex items-baseline gap-1 text-xl leading-none text-is-text-primary min-h-[44px] items-center ${className}`}
    >
      Career Dojo
      <LogoMark size={7} />
    </a>
  );
}
