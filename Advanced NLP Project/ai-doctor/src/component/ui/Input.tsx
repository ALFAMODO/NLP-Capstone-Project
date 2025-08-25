// components/ui/Input.tsx
import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  className?: string;
}

export const Input: React.FC<InputProps> = ({ className = '', ...props }) => {
  return (
    <input
      className={`border-2 border-gray-300 rounded-lg px-4 py-4  text-gray-700 placeholder-gray-500 shadow-sm focus:outline-none focus:ring-4 focus:ring-blue-300 focus:border-blue-500 transition duration-200 ${className}`}
      {...props}
    />
  );
};
