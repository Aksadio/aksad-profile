import { useEffect, useRef } from 'react';

interface TouchFeedbackProps {
  children: React.ReactNode;
  className?: string;
}

export default function TouchFeedback({ children, className = '' }: TouchFeedbackProps) {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const handleTouchStart = () => {
      element.style.transform = 'scale(0.98)';
      element.style.opacity = '0.9';
    };

    const handleTouchEnd = () => {
      element.style.transform = 'scale(1)';
      element.style.opacity = '1';
    };

    element.addEventListener('touchstart', handleTouchStart);
    element.addEventListener('touchend', handleTouchEnd);

    return () => {
      element.removeEventListener('touchstart', handleTouchStart);
      element.removeEventListener('touchend', handleTouchEnd);
    };
  }, []);

  return (
    <div
      ref={elementRef}
      className={`transition-smooth ${className}`}
      style={{
        transitionProperty: 'transform, opacity',
        transitionDuration: '150ms',
        transitionTimingFunction: 'cubic-bezier(0.23, 1, 0.32, 1)',
      }}
    >
      {children}
    </div>
  );
}
