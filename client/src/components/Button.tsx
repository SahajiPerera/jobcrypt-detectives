import type { ButtonHTMLAttributes } from 'react';

type Variant = 'primary' | 'danger' | 'ghost';

const styles: Record<Variant, string> = {
  primary: 'bg-amber-crypt text-charcoal-900 hover:brightness-110',
  danger: 'bg-blood-crypt text-white hover:brightness-110',
  ghost: 'bg-transparent text-bone border border-charcoal-600 hover:bg-charcoal-700',
};

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

export default function Button({ variant = 'primary', className = '', ...props }: Props) {
  return (
    <button
      className={`px-4 py-2 rounded-lg font-semibold text-sm transition disabled:opacity-50 disabled:cursor-not-allowed ${styles[variant]} ${className}`}
      {...props}
    />
  );
}