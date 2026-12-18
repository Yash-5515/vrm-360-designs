import type { ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

function mapDelayClass(delay?: number): string {
  if (!delay || delay <= 0) return '';
  if (delay <= 0.18) return 'delay-1';
  if (delay <= 0.34) return 'delay-2';
  return 'delay-3';
}

export function Reveal({ children, delay = 0, className = '' }: RevealProps) {
  const delayClass = mapDelayClass(delay);
  return (
    <div className={`reveal ${delayClass} ${className}`.trim()}>
      {children}
    </div>
  );
}
