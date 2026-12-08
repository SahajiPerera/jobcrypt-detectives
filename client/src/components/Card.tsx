import type { HTMLAttributes } from 'react';

export default function Card({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`bg-charcoal-800 border border-charcoal-600 rounded-xl p-4 ${className}`}
      {...props}
    />
  );
}