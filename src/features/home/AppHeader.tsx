import Logo from '@/components/site/Logo';

/** Top line of the app's main screens: the wordmark, which leads to the start. */
export default function AppHeader() {
  return (
    <header className="flex items-center justify-between -mb-4">
      <Logo />
    </header>
  );
}
