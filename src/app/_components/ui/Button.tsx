// Example: src/app/_components/ui/Button.tsx (Client Component)
'use client'; // This directive marks it as a client component

import { useLogger } from 'next-axiom';
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export function Button({ children, ...props }: ButtonProps) {
  const log = useLogger();

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    log.debug('Button clicked', { buttonText: children, eventType: event.type });
    if (props.onClick) {
      props.onClick(event);
    }
  };

  return (
    <button
      className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
      onClick={handleClick}
      {...props}
    >
      {children}
    </button>
  );
}