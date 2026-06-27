import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function Card({ className = '', children, ...props }: CardProps) {
  return (
    <div
      className={`rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6 shadow-xl transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 dark:bg-black/40 dark:border-zinc-800/50 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
