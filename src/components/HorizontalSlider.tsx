import React, { useRef, useState } from 'react';

interface HorizontalSliderProps {
  children: React.ReactNode;
  className?: string;
  scrollRef?: React.RefObject<HTMLDivElement>;
  role?: string;
  ariaLabel?: string;
}

export const HorizontalSlider: React.FC<HorizontalSliderProps> = ({
  children,
  className = '',
  scrollRef,
  role,
  ariaLabel,
}) => {
  const internalRef = useRef<HTMLDivElement>(null);
  const containerRef = scrollRef ?? internalRef;

  const isPointerDown = useRef(false);
  const startX = useRef(0);
  const startScrollLeft = useRef(0);
  const hasDragged = useRef(false);
  const [dragging, setDragging] = useState(false);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el || e.button !== 0) return;
    isPointerDown.current = true;
    hasDragged.current = false;
    startX.current = e.pageX;
    startScrollLeft.current = el.scrollLeft;
    setDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!isPointerDown.current || !el) return;
    const dx = e.pageX - startX.current;
    if (Math.abs(dx) > 4) {
      hasDragged.current = true;
    }
    el.scrollLeft = startScrollLeft.current - dx;
  };

  const endDrag = () => {
    isPointerDown.current = false;
    setDragging(false);
  };

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (hasDragged.current) {
      e.preventDefault();
      e.stopPropagation();
      hasDragged.current = false;
    }
  };

  return (
    <div
      ref={containerRef}
      role={role}
      aria-label={ariaLabel}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={endDrag}
      onMouseLeave={endDrag}
      onClickCapture={handleClickCapture}
      style={{ WebkitOverflowScrolling: 'touch' }}
      className={`flex overflow-x-auto no-scrollbar touch-pan-x ${
        dragging ? 'cursor-grabbing' : 'cursor-grab'
      } ${className}`.trim()}
    >
      {children}
    </div>
  );
};
