import React from 'react';

interface BoxAvatarProps {
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  className?: string;
  showBorder?: boolean;
  glow?: boolean;
}

const sizeClasses = {
  sm: 'w-8 h-8 min-w-[2rem]',
  md: 'w-11 h-11 min-w-[2.75rem]',
  lg: 'w-16 h-16 min-w-[4rem]',
  xl: 'w-24 h-24 min-w-[6rem]',
  '2xl': 'w-32 h-32 min-w-[8rem]'
};

export const BoxAvatar: React.FC<BoxAvatarProps> = ({
  size = 'md',
  className = '',
  showBorder = true,
  glow = false
}) => {
  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-2xl overflow-hidden shrink-0 select-none ${sizeClasses[size]} ${
        showBorder ? 'ring-2 ring-amber-400/80 shadow-md' : ''
      } ${glow ? 'shadow-[0_0_25px_rgba(254,237,1,0.45)]' : ''} ${className}`}
      style={{ backgroundColor: '#feed01' }}
      title="Avatar Box Tự Kỷ AOV"
    >
      <svg
        viewBox="0 0 300 300"
        className="w-full h-full object-cover"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="300" height="300" fill="#feed01" />
        <ellipse cx="106" cy="98" rx="22" ry="52" fill="#0c0c0c" />
        <ellipse cx="194" cy="98" rx="22" ry="52" fill="#0c0c0c" />
        <circle cx="39" cy="155" r="11" fill="#0c0c0c" />
        <circle cx="261" cy="155" r="11" fill="#0c0c0c" />
        <path
          d="M 39 155 C 75 258, 225 258, 261 155"
          fill="none"
          stroke="#0c0c0c"
          strokeWidth="19"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};
