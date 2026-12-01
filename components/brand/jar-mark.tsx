import { useId } from 'react';

// Option A's shallow return, square baseline, and slanted terminal.
export const jarCut = { rise: 43, run: 92 };

export const jarMarkPath = 'M236 0H348V343C348 376 323 400 289 400H0V304L92 261V321H210C227 321 236 312 236 293Z';

export function JarMark({ trace = false }: { trace?: boolean }) {
  const id = useId();

  return (
    <svg viewBox="0 0 348 400" aria-hidden="true" focusable="false" className="jar-mark">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#8e6940" />
          <stop offset=".36" stopColor="#dec18a" />
          <stop offset=".64" stopColor="#b08550" />
          <stop offset="1" stopColor="#e5ca95" />
        </linearGradient>
        <pattern id={id + '-grain'} width="11" height="5" patternUnits="userSpaceOnUse">
          <path d="M0 .5H11M0 3H11" stroke="#fff9e7" strokeWidth=".35" opacity=".2" />
          <path d="M0 1.5H11M0 4.2H11" stroke="#4b351b" strokeWidth=".35" opacity=".22" />
        </pattern>
      </defs>
      <g data-jar-fill>
        <path d={jarMarkPath} fill={`url(#${id})`} />
        <path d={jarMarkPath} fill={`url(#${id}-grain)`} />
      </g>
      {trace && (
        <g opacity="0" data-jar-construction fill="none" stroke="var(--jar-accent)">
          <path d="M236 -18V310M348 -18V343M-18 400H366M-18 312L113 251" strokeWidth="1" opacity=".36" vectorEffect="non-scaling-stroke" />
          <path data-jar-trace d={jarMarkPath} pathLength="1" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
          <circle data-jar-pen cx="236" cy="0" r="4" fill="var(--jar-accent)" stroke="none" />
        </g>
      )}
    </svg>
  );
}
