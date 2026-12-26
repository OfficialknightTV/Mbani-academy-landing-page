import React from 'react';
import { getDayCounterpart, useTheme } from '../context/ThemeContext';

interface ThemedImageProps {
  src: string;
  alt: string;
  className?: string;
  draggable?: boolean;
  referrerPolicy?: React.HTMLAttributeReferrerPolicy;
}

/**
 * Keeps both Night and Day live captures mounted & decoded so theme switches
 * (via View Transitions API) capture a crisp, already-painted frame with zero pop-in.
 * Leaves legacy screenshots untouched.
 */
export function ThemedImage({
  src,
  alt,
  className = '',
  draggable,
  referrerPolicy = 'no-referrer',
}: ThemedImageProps) {
  const { theme } = useTheme();
  const daySrc = getDayCounterpart(src);

  if (!daySrc) {
    return (
      <img
        src={src}
        alt={alt}
        draggable={draggable}
        referrerPolicy={referrerPolicy}
        className={className}
      />
    );
  }

  const isDay = theme === 'day';

  return (
    <span className="relative block h-full w-full overflow-hidden">
      <img
        src={src}
        alt={alt}
        draggable={draggable}
        decoding="async"
        referrerPolicy={referrerPolicy}
        className={`${className} ${isDay ? 'opacity-0' : 'opacity-100'}`}
      />
      <img
        src={daySrc}
        alt=""
        aria-hidden="true"
        draggable={draggable}
        decoding="async"
        referrerPolicy={referrerPolicy}
        className={`pointer-events-none absolute inset-0 h-full w-full ${className.replace(/\brelative\b/g, '')} ${
          isDay ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </span>
  );
}
