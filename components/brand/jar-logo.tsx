import Link from 'next/link';

export function JarLogo({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <Link href="/" className="wordmark" aria-label="JAR Advisory home" onClick={onNavigate}>
      <span>JAR</span><span>ADVISORY</span>
    </Link>
  );
}
