import type { InputHTMLAttributes } from 'react';

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export default function Input({ label, error, className = '', ...props }: Props) {
  return (
    <label className="block text-sm">
      {label && <span className="block mb-1 text-bone/70">{label}</span>}
      <input
        className={`w-full px-3 py-2 rounded-lg bg-charcoal-900 border border-charcoal-600 text-bone placeholder:text-bone/30 focus:outline-none focus:border-amber-crypt ${className}`}
        {...props}
      />
      {error && <span className="block mt-1 text-blood-crypt text-xs">{error}</span>}
    </label>
  );
}