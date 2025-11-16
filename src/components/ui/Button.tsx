import React from 'react';

interface NewButtonProps {
  onClick: (event: React.MouseEvent<HTMLButtonElement>) => void;
  className?: string;
}

const NewButton: React.FC<NewButtonProps> = ({ onClick, className = '' }) => {
  return (
    <button
  onClick={onClick}
  className={`flex items-center gap-1 px-5 py-3  hover:bg-gray-200 rounded-full transition-colors ${className}`}
  style={{backgroundColor:'#F0F4F8'}}
>
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
  <span className="text-sm font-medium text-gray-900">New</span>
</button>

  );
};

export default NewButton;
