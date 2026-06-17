import React from 'react';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary';
  children: React.ReactNode;
};

export default function Button({ variant = 'primary', children, className = '', ...props }: ButtonProps) {
  const baseStyles = "flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg font-medium shadow-sm transition-all active:scale-[0.98]";
  
  const variants = {
    primary: "bg-ugle-green text-white hover:bg-[#68AA3B] hover:shadow-lg hover:-translate-y-0.5",
    secondary: "bg-white/50 backdrop-blur-sm text-ugle-slate border border-ugle-light hover:border-ugle-gray/30 hover:bg-white"
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
