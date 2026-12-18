import React from 'react';
import { IconProps } from '../icon.contract';

export const IconBrandLogo = ({ 
  size = 16, 
  color = 'currentColor',
  className,
  ...props 
}: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={color}
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path fill={color} d="M 12 0.533 L 21.467 5.067 L 12 9.6 L 2.533 5.067 Z" />
    <path fill={color} d="M 2.533 10.4 L 12 14.933 L 21.467 10.4 L 21.467 12.533 L 12 17.067 L 2.533 12.533 Z" />
    <path fill={color} d="M 2.533 16.8 L 12 21.333 L 21.467 16.8 L 21.467 18.933 L 12 23.467 L 2.533 18.933 Z" />
  </svg>
);
