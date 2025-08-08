import React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
}

export const Button: React.FC<ButtonProps> = ({ children, variant = "primary", className = '', ...props}) => {
  const base = 'oh-btn';
  const variants = {
    primary: 'oh-btn--primary',
    secondary: 'oh-btn--secondary',
  } as const;

  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};