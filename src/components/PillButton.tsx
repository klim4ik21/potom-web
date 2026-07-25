import type { ButtonHTMLAttributes, ReactNode } from 'react';
import './PillButton.css';

interface PillButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

export default function PillButton({ children, className, ...rest }: PillButtonProps) {
  return (
    <button className={`pill-button ${className ?? ''}`} {...rest}>
      {children}
    </button>
  );
}
