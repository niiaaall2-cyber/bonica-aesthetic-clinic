import React from 'react';

interface CrestProps {
  className?: string;
}

export const BonicaCrest: React.FC<CrestProps> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="1.4" />
    <path
      d="M16 5.5C19.5 9.2 21.5 12.7 21.5 16C21.5 19.3 19.5 22.8 16 26.5C12.5 22.8 10.5 19.3 10.5 16C10.5 12.7 12.5 9.2 16 5.5Z"
      stroke="currentColor"
      strokeWidth="1.4"
    />
    <circle cx="16" cy="16" r="2.2" fill="currentColor" />
  </svg>
);
