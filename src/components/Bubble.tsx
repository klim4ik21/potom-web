import { useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import './Bubble.css';

interface BubbleProps {
  label: string;
  size?: number;
  delay?: number;
  duration?: number;
  driftX?: number;
  className?: string;
}

export default function Bubble({
  label,
  size = 96,
  delay = 0,
  duration = 7,
  driftX = 12,
  className,
}: BubbleProps) {
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0, baseX: 0, baseY: 0 });

  const driftStyle = {
    width: size,
    height: size,
    animationDelay: `${delay}s`,
    animationDuration: `${duration}s`,
    animationPlayState: dragging ? 'paused' : 'running',
    '--drift-x': `${driftX}px`,
  } as CSSProperties;

  const wrapperStyle: CSSProperties = {
    transform: `translate(${dragOffset.x}px, ${dragOffset.y}px)`,
    transition: dragging ? 'none' : 'transform 0.5s cubic-bezier(0.34, 1.2, 0.64, 1)',
  };

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStart.current = { x: e.clientX, y: e.clientY, baseX: dragOffset.x, baseY: dragOffset.y };
    setDragging(true);
  }

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    if (!dragging) return;
    setDragOffset({
      x: dragStart.current.baseX + (e.clientX - dragStart.current.x),
      y: dragStart.current.baseY + (e.clientY - dragStart.current.y),
    });
  }

  function onPointerUp(e: PointerEvent<HTMLDivElement>) {
    e.currentTarget.releasePointerCapture(e.pointerId);
    setDragging(false);
    setDragOffset({ x: 0, y: 0 });
  }

  return (
    <div
      className={`bubble-drag-wrapper ${dragging ? 'bubble-drag-active' : ''}`}
      style={wrapperStyle}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      <div
        className={`bubble ${dragging ? 'bubble-dragging' : ''} ${className ?? ''}`}
        style={driftStyle}
      >
        <span className="bubble-label">{label}</span>
      </div>
    </div>
  );
}
