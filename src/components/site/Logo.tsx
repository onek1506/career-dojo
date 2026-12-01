// The Career Dojo logo: the name as a wordmark in Instrument Serif, nothing else.
// Always links to "/", which is a full page load on purpose: the root routing
// script then sends returning learners to /home and newcomers to the landing page.

const serif = 'font-[family-name:var(--font-is-serif)]';

export default function Logo({ className = '' }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-html-link-for-pages -- full load runs the routing script
    <a
      href="/"
      aria-label="Career Dojo, zur Startseite"
      className={`${serif} inline-flex items-center text-xl leading-none text-is-text-primary min-h-[44px] ${className}`}
    >
      Career Dojo
    </a>
  );
}
