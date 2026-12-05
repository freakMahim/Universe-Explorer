import type { SVGProps } from 'react';
import type { ReactNode } from 'react';

export type IconName = 'arrow' | 'book' | 'check' | 'chevron' | 'close' | 'compass' | 'expand' | 'globe' | 'heart' | 'home' | 'info' | 'moon' | 'pause' | 'play' | 'refresh' | 'search' | 'shuffle' | 'spark' | 'speed' | 'sun' | 'telescope' | 'planet';

const paths: Record<IconName, ReactNode> = {
  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21z" /><path d="M4 5.5v13A2.5 2.5 0 0 1 6.5 16H20M8 7h8M8 10h6" /></>,
  check: <path d="m5 12 4 4L19 6" />,
  chevron: <path d="m9 18 6-6-6-6" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  compass: <><circle cx="12" cy="12" r="9" /><path d="m15.8 8.2-2.1 5.5-5.5 2.1 2.1-5.5z" /></>,
  expand: <><path d="M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m13-5v3a2 2 0 0 1-2 2h-3" /><path d="M8 8h8v8H8z" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" /></>,
  heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />,
  home: <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" />,
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5m0-8h.01" /></>,
  moon: <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5 8.5 8.5 0 1 0 20.5 14.5Z" />,
  pause: <><path d="M8 5v14M16 5v14" /></>,
  play: <path d="m8 5 12 7-12 7z" />,
  refresh: <><path d="M20 7v5h-5M4 17v-5h5" /><path d="M5.5 9A7 7 0 0 1 17.8 6L20 12M4 12l2.2 6A7 7 0 0 0 18.5 15" /></>,
  search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></>,
  shuffle: <><path d="m18 14 4 4-4 4M18 2l4 4-4 4" /><path d="M2 18h2.5a7 7 0 0 0 5-2l5-5a7 7 0 0 1 5-2H22M2 6h2.5a7 7 0 0 1 5 2l1.3 1.3M13.2 14.7l1.3 1.3a7 7 0 0 0 5 2H22" /></>,
  spark: <><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" /><path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z" /></>,
  speed: <><path d="M12 14 16 8M20.2 15a9 9 0 1 1-.5-7.8" /><path d="M12 14h.01" /></>,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
  telescope: <><path d="m14 6 4-4 4 4-4 4zM2 22l7-7m1-1 3 3m-1-6 4 4m-9 2 4 4m-9-1 3-3m8-12-5 5-3-3 5-5" /></>,
  planet: <><circle cx="12" cy="12" r="5" /><path d="M2.5 13.5c1.6 1.3 5.2.8 9.3-.7 4.7-1.8 8.2-4.3 7.7-5.7-.3-.9-2-.9-4.4-.3" /></>,
};

interface IconProps extends SVGProps<SVGSVGElement> { name: IconName; size?: number; }

export function Icon({ name, size = 18, ...props }: IconProps) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...props}>{paths[name]}</svg>;
}
