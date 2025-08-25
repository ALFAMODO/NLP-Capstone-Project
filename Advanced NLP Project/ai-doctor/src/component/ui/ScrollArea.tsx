// components/ui/ScrollArea.tsx
import React from 'react';

interface ScrollAreaProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
}

export const ScrollArea: React.FC<ScrollAreaProps> = ({ className = '', children, ...props }) => {
  return (
    <div className={`overflow-y-auto ${className}`} style={{ maxHeight: '100%' }} {...props}>
      {children}
    </div>
  );
};
