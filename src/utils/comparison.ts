export const PRODUCTION_APP_URL = 'https://mbani-academy.pages.dev' as const;

export function clampPercent(value: number, min = 2, max = 98): number {
  if (!Number.isFinite(value)) return 50;
  return Math.min(max, Math.max(min, Math.round(value * 10) / 10));
}

export function stepPercent(current: number, delta: number): number {
  return clampPercent(current + delta);
}

export function computePointerPercent(clientX: number, rectLeft: number, rectWidth: number): number {
  if (rectWidth <= 0 || !Number.isFinite(clientX)) return 50;
  const raw = ((clientX - rectLeft) / rectWidth) * 100;
  return clampPercent(raw);
}

export function isAllowedProductionUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.origin === PRODUCTION_APP_URL && parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function computeEvolutionProgress(index: number, total: number): number {
  if (total <= 1) return 100;
  const bounded = Math.min(total - 1, Math.max(0, index));
  return Math.round((bounded / (total - 1)) * 1000) / 10;
}

export function getAdjacentIndex(current: number, direction: 'prev' | 'next', total: number): number {
  if (total <= 0) return 0;
  if (direction === 'next') {
    return Math.min(total - 1, current + 1);
  }
  return Math.max(0, current - 1);
}

export function computeTiltTransform(
  pointerX: number,
  pointerY: number,
  width: number,
  height: number,
  maxDeg = 7
): { rotateX: number; rotateY: number; glowX: number; glowY: number } {
  if (width <= 0 || height <= 0) {
    return { rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 };
  }
  const normX = Math.min(1, Math.max(0, pointerX / width));
  const normY = Math.min(1, Math.max(0, pointerY / height));
  const rotateY = Math.round((normX - 0.5) * maxDeg * 2 * 100) / 100;
  const rotateX = Math.round((0.5 - normY) * maxDeg * 2 * 100) / 100;
  return {
    rotateX,
    rotateY,
    glowX: Math.round(normX * 1000) / 10,
    glowY: Math.round(normY * 1000) / 10,
  };
}

export function formatTimerSeconds(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(Number.isFinite(totalSeconds) ? totalSeconds : 0));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function isReadOnlySqlQuery(sql: string): boolean {
  const trimmed = sql.trim().replace(/^--[^\n]*\n/gm, '').trim();
  if (!trimmed) return false;
  return (
    /^(select|with|pragma|explain)\b/i.test(trimmed) &&
    !/\b(drop|delete|insert|update|alter|create|attach|detach)\b/i.test(trimmed)
  );
}

export function extractFirstName(raw: string): string {
  const cleaned = raw.trim().replace(/\s+/g, ' ');
  if (!cleaned) return '';
  const firstWord = cleaned.split(' ')[0];
  return firstWord.charAt(0).toUpperCase() + firstWord.slice(1);
}


