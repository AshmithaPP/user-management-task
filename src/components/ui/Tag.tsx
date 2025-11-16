import { type ReactNode } from 'react';

interface TagProps {
  children?: ReactNode;
  className?: string;
}

export const Tag: React.FC<TagProps> = ({ children, className = '' }) => {
  return (
    <span
      className={`
        inline-flex items-center
        border border-gray-500
        bg-white text-gray-700
        px-2.5 py-0.5   /* smaller height */
        text-xs         /* smaller text */
        rounded-md      /* rectangle shape */
        ${className}
      `}
    >
      {children}
    </span>
  );
};
