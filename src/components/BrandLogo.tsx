import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'light', className = 'h-10 w-auto' }) => {
  const isDark = variant === 'dark';

  return (
    <svg
      className={className}
      viewBox="0 0 212 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Venture Zone"
    >
      <g transform="translate(86, 1) scale(0.95)">
        <path
          d="M4 6C4 3.5 6 2 8.2 2H15.5L21 12.5C17.5 13 13 12.2 10 9.8L4 6Z"
          fill={isDark ? '#FFFFFF' : '#00b294'}
        />
        <path
          d="M7.5 14C11.5 16.5 16.5 16.8 20.5 14.5L29 2H37.5C39.2 2 40.3 3.7 39.5 5.3L24.2 31.5C22.4 34.6 17.8 34.6 16 31.5L7.5 14Z"
          fill="#ff0031"
        />
      </g>
      <text
        x="106"
        y="49"
        textAnchor="middle"
        fontFamily="'Hanken Grotesk', 'Poppins', sans-serif"
        fontWeight="800"
        fontSize="24"
        letterSpacing="-0.5"
      >
        <tspan fill={isDark ? '#FFFFFF' : '#ff0031'}>Venture</tspan>
        <tspan fill={isDark ? '#FFFFFF' : '#00b294'} dx="4">
          Zone
        </tspan>
      </text>
    </svg>
  );
};
