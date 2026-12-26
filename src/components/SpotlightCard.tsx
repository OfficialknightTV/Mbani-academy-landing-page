import React, { useRef, useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { computeTiltTransform } from '../utils/comparison';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  tilt?: boolean;
  maxTiltDeg?: number;
  beam?: boolean;
}

export function SpotlightCard({
  children,
  className = '',
  tilt = true,
  maxTiltDeg = 4.5,
  beam = false,
}: SpotlightCardProps) {
  const { theme } = useTheme();
  const isDay = theme === 'day';
  const cardRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState({
    active: false,
    rotateX: 0,
    rotateY: 0,
    glowX: 50,
    glowY: 50,
  });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    const { rotateX, rotateY, glowX, glowY } = computeTiltTransform(
      event.clientX - rect.left,
      event.clientY - rect.top,
      rect.width,
      rect.height,
      tilt ? maxTiltDeg : 0
    );
    setState({ active: true, rotateX, rotateY, glowX, glowY });
  };

  const handleMouseLeave = () => {
    setState((prev) => ({ ...prev, active: false, rotateX: 0, rotateY: 0 }));
  };

  const transformStyle = tilt
    ? `perspective(1000px) rotateX(${state.rotateX}deg) rotateY(${state.rotateY}deg)`
    : undefined;

  const borderGlow = isDay
    ? `radial-gradient(380px circle at ${state.glowX}% ${state.glowY}%, rgba(24,24,27,0.34), rgba(24,24,27,0.08) 42%, transparent 72%)`
    : `radial-gradient(380px circle at ${state.glowX}% ${state.glowY}%, rgba(255,255,255,0.42), rgba(161,161,170,0.12) 40%, transparent 72%)`;

  const surfaceSheen = isDay
    ? `radial-gradient(420px circle at ${state.glowX}% ${state.glowY}%, rgba(24,24,27,0.04), transparent 60%)`
    : `radial-gradient(420px circle at ${state.glowX}% ${state.glowY}%, rgba(244,244,245,0.075), transparent 60%)`;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: transformStyle,
        transition: state.active
          ? 'transform 120ms cubic-bezier(0.16, 1, 0.3, 1)'
          : 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
        willChange: state.active ? 'transform' : 'auto',
      }}
      className={`group relative rounded-2xl p-[1px] ${beam ? 'border-beam-ring' : ''} ${className}`}
    >
      {/* Hairline static border base */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl border border-white/[0.09]"
      />

      {/* Cursor-following silver border glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{
          opacity: state.active ? 1 : 0,
          background: borderGlow,
        }}
      />

      {/* Inner obsidian / paper surface */}
      <div className="relative z-10 h-full w-full overflow-hidden rounded-[15px] bg-[#09090c] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-colors duration-300">
        {/* Soft specular surface sheen following cursor */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: state.active ? 1 : 0,
            background: surfaceSheen,
          }}
        />
        <div className="relative z-10 h-full">{children}</div>
      </div>
    </div>
  );
}
