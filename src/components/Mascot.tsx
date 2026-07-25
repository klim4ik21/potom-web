import { useEffect, useState } from 'react';
import './Mascot.css';

export type MascotMood = 'idle' | 'happy' | 'thinking' | 'sad' | 'pay';

type Pixel = [x: number, y: number, color: string];

const ACCENT = '#8f9cff';
const HILITE = '#e3e7ff';
const FACE = '#ffffff';

const CX = 16;
const CY = 16;
const R = 13;

function buildShell(): Pixel[] {
  const pts = new Map<string, Pixel>();
  const steps = 220;
  for (let i = 0; i < steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    const x = Math.round(CX + R * Math.cos(a));
    const y = Math.round(CY + R * Math.sin(a));
    const dx = x - CX;
    const dy = y - CY;
    const isHighlight = dx < -3 && dy < -5 && dx > -9 && dy > -11;
    pts.set(`${x},${y}`, [x, y, isHighlight ? HILITE : ACCENT]);
  }
  return Array.from(pts.values());
}

const SHELL = buildShell();

function line(points: Array<[number, number]>, color = FACE): Pixel[] {
  return points.map(([x, y]) => [x, y, color]);
}

function eyeDot(x: number, y: number): Pixel[] {
  return line([
    [x, y],
    [x + 1, y],
    [x, y + 1],
    [x + 1, y + 1],
  ]);
}

function eyeFlat(x: number, y: number): Pixel[] {
  return line([
    [x - 1, y],
    [x, y],
    [x + 1, y],
  ]);
}

function eyeArc(x: number, y: number): Pixel[] {
  return line([
    [x - 1, y + 1],
    [x, y],
    [x + 1, y + 1],
  ]);
}

function eyeDollar(x: number, y: number): Pixel[] {
  return line([
    [x, y - 1],
    [x, y],
    [x, y + 1],
    [x, y + 2],
    [x - 1, y],
    [x + 1, y],
    [x - 1, y + 1],
    [x + 1, y + 1],
  ]);
}

const SMILE = line([
  [13, 20],
  [14, 21],
  [15, 21],
  [16, 21],
  [17, 21],
  [18, 21],
  [19, 20],
]);

const WIDE_SMILE = line([
  [12, 19],
  [13, 20],
  [14, 21],
  [15, 22],
  [16, 22],
  [17, 22],
  [18, 21],
  [19, 20],
  [20, 19],
]);

const FROWN = line([
  [13, 21],
  [14, 20],
  [15, 20],
  [16, 20],
  [17, 20],
  [18, 20],
  [19, 21],
]);

const FLAT_MOUTH = line([
  [15, 20],
  [16, 20],
  [17, 20],
]);

const DOTS: Pixel[][] = [
  [],
  line([[16, 1]]),
  line([
    [14, 1],
    [18, 1],
  ]),
  line([
    [14, 1],
    [16, 0],
    [18, 1],
  ]),
];

const FRAMES: Record<MascotMood, Pixel[][]> = {
  idle: [
    [...eyeDot(11, 13), ...eyeDot(19, 13), ...SMILE],
    [...eyeDot(11, 13), ...eyeDot(19, 13), ...SMILE],
    [...eyeDot(11, 13), ...eyeDot(19, 13), ...SMILE],
    [...eyeFlat(12, 14), ...eyeFlat(20, 14), ...SMILE],
  ],
  happy: [
    [...eyeArc(12, 13), ...eyeArc(20, 13), ...WIDE_SMILE],
    [...eyeArc(12, 12), ...eyeArc(20, 12), ...WIDE_SMILE],
  ],
  thinking: [
    [...eyeDot(10, 13), ...eyeDot(18, 13), ...FLAT_MOUTH, ...DOTS[1]],
    [...eyeDot(11, 13), ...eyeDot(19, 13), ...FLAT_MOUTH, ...DOTS[2]],
    [...eyeDot(12, 13), ...eyeDot(20, 13), ...FLAT_MOUTH, ...DOTS[3]],
    [...eyeDot(11, 13), ...eyeDot(19, 13), ...FLAT_MOUTH, ...DOTS[0]],
  ],
  sad: [
    [...eyeFlat(12, 14), ...eyeFlat(20, 14), ...FROWN, ...line([[11, 17]], ACCENT)],
    [...eyeFlat(12, 14), ...eyeFlat(20, 14), ...FROWN, ...line([[11, 18]], ACCENT)],
    [...eyeFlat(12, 14), ...eyeFlat(20, 14), ...FROWN, ...line([[11, 19]], ACCENT)],
  ],
  pay: [
    [...eyeDollar(12, 14), ...eyeDollar(20, 14), ...FLAT_MOUTH],
    [...eyeDollar(12, 13), ...eyeDollar(20, 13), ...FLAT_MOUTH],
  ],
};

interface MascotProps {
  mood?: MascotMood;
  size?: number | string;
  className?: string;
}

export default function Mascot({ mood = 'idle', size = 120, className }: MascotProps) {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    setFrame(0);
    const id = setInterval(() => {
      setFrame((f) => f + 1);
    }, 350);
    return () => clearInterval(id);
  }, [mood]);

  const frames = FRAMES[mood];
  const face = frames[frame % frames.length];
  const motionClass = mood === 'happy' ? 'mascot-bounce' : 'mascot-float';

  return (
    <div
      className={`mascot ${motionClass} ${className ?? ''}`}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 32 32" width="100%" height="100%" aria-hidden="true">
        {SHELL.map(([x, y, color]) => (
          <rect key={`s-${x}-${y}`} x={x} y={y} width={1} height={1} fill={color} />
        ))}
        {face.map(([x, y, color], i) => (
          <rect key={`f-${i}-${x}-${y}`} x={x} y={y} width={1} height={1} fill={color} />
        ))}
      </svg>
    </div>
  );
}
