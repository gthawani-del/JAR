import Link from 'next/link';
import { jarMarkPath } from './jar-mark';

export function JarLogo({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <Link href="/" className="wordmark" aria-label="JAR Advisory home" onClick={onNavigate}>
      <svg viewBox="0 0 1160 400" aria-hidden="true" focusable="false">
        <path d={jarMarkPath} fill="currentColor" />
        <path d="M370 400L542 0H642L813 400H709L673 310H509L473 400ZM539 230H641L590 99Z" fill="currentColor" fillRule="evenodd" />
        <path d="M831 0H1015C1100 0 1145 56 1145 127C1145 188 1110 233 1055 248L1160 400H1054L942 254H925V400H831ZM925 83V172H1006C1033 172 1051 155 1051 127C1051 100 1033 83 1006 83Z" fill="currentColor" fillRule="evenodd" />
      </svg>
      <span>ADVISORY</span>
    </Link>
  );
}
