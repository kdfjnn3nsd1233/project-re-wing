import React, { useMemo, useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { BirdShapeType } from '../types';

interface Point {
  x: number;
  y: number;
}

interface ParticleBirdProps {
  isFlock?: boolean;
  color?: string;
  size?: number;
  className?: string;
  shapeType?: BirdShapeType;
}

// Arctic Tern (Long wings, slender)
const TERN_SHAPE: Point[] = [
  { x: 50, y: 20 }, { x: 49, y: 18 }, { x: 51, y: 18 }, // Head
  { x: 50, y: 30 }, { x: 48, y: 35 }, { x: 52, y: 35 }, // Neck
  { x: 50, y: 45 }, { x: 46, y: 50 }, { x: 54, y: 50 }, // Body
  { x: 50, y: 60 }, { x: 48, y: 70 }, { x: 52, y: 70 }, { x: 50, y: 80 }, // Long tail
  { x: 40, y: 40 }, { x: 30, y: 35 }, { x: 20, y: 30 }, { x: 10, y: 25 }, { x: 2, y: 22 }, // Left Wing
  { x: 42, y: 48 }, { x: 32, y: 45 }, { x: 22, y: 42 }, { x: 12, y: 40 },
  { x: 60, y: 40 }, { x: 70, y: 35 }, { x: 80, y: 30 }, { x: 90, y: 25 }, { x: 98, y: 22 }, // Right Wing
  { x: 58, y: 48 }, { x: 68, y: 45 }, { x: 78, y: 42 }, { x: 88, y: 40 },
];

// Red-crowned Crane (Long legs, large wings)
const CRANE_SHAPE: Point[] = [
  { x: 50, y: 10 }, { x: 50, y: 15 }, { x: 49, y: 12 }, { x: 51, y: 12 }, // Head
  { x: 50, y: 25 }, { x: 50, y: 35 }, { x: 50, y: 45 }, // Long neck
  { x: 50, y: 55 }, { x: 42, y: 60 }, { x: 58, y: 60 }, { x: 50, y: 65 }, { x: 45, y: 58 }, { x: 55, y: 58 }, // Large body
  { x: 48, y: 75 }, { x: 52, y: 75 }, { x: 48, y: 85 }, { x: 52, y: 85 }, { x: 47, y: 92 }, { x: 53, y: 92 }, // Long legs
  { x: 35, y: 50 }, { x: 25, y: 45 }, { x: 15, y: 40 }, { x: 5, y: 45 }, { x: 20, y: 42 }, // Left Wing
  { x: 38, y: 58 }, { x: 28, y: 55 }, { x: 18, y: 52 },
  { x: 65, y: 50 }, { x: 75, y: 45 }, { x: 85, y: 40 }, { x: 95, y: 45 }, { x: 80, y: 42 }, // Right Wing
  { x: 62, y: 58 }, { x: 72, y: 55 }, { x: 82, y: 52 },
];

// Stork (Similar to crane but heavier beak)
const STORK_SHAPE: Point[] = [
  { x: 50, y: 15 }, { x: 55, y: 15 }, { x: 60, y: 16 }, // Heavy beak
  { x: 50, y: 25 }, { x: 50, y: 35 }, { x: 50, y: 45 }, // Neck
  { x: 50, y: 55 }, { x: 40, y: 60 }, { x: 60, y: 60 }, { x: 50, y: 70 }, // Body
  { x: 48, y: 80 }, { x: 52, y: 80 }, { x: 48, y: 90 }, { x: 52, y: 90 }, // Legs
  { x: 30, y: 45 }, { x: 15, y: 40 }, { x: 5, y: 45 }, // Left Wing
  { x: 70, y: 45 }, { x: 85, y: 40 }, { x: 95, y: 45 }, // Right Wing
];

// Swan (Curved neck)
const SWAN_SHAPE: Point[] = [
  { x: 60, y: 20 }, { x: 62, y: 22 }, // Head
  { x: 58, y: 25 }, { x: 55, y: 30 }, { x: 52, y: 35 }, { x: 50, y: 40 }, // Curved neck
  { x: 50, y: 55 }, { x: 40, y: 60 }, { x: 60, y: 60 }, { x: 70, y: 65 }, { x: 50, y: 75 }, // Large body
  { x: 45, y: 80 }, { x: 55, y: 80 }, // Short legs
  { x: 30, y: 50 }, { x: 20, y: 55 }, { x: 70, y: 50 }, { x: 80, y: 55 }, // Wings
];

// Spoonbill (Unique beak)
const SPOONBILL_SHAPE: Point[] = [
  { x: 50, y: 20 }, { x: 55, y: 20 }, { x: 60, y: 18 }, { x: 62, y: 22 }, // Spoon beak
  { x: 50, y: 30 }, { x: 50, y: 40 }, // Neck
  { x: 50, y: 55 }, { x: 42, y: 60 }, { x: 58, y: 60 }, { x: 50, y: 70 }, // Body
  { x: 48, y: 80 }, { x: 52, y: 80 }, { x: 48, y: 90 }, { x: 52, y: 90 }, // Legs
  { x: 35, y: 45 }, { x: 20, y: 40 }, { x: 65, y: 45 }, { x: 80, y: 40 }, // Wings
];

// Flamingo (Very long neck and legs, pinkish vibe)
const FLAMINGO_SHAPE: Point[] = [
  { x: 60, y: 15 }, { x: 58, y: 18 }, // Head
  { x: 55, y: 25 }, { x: 52, y: 35 }, { x: 50, y: 45 }, { x: 50, y: 55 }, // S-curve neck
  { x: 50, y: 65 }, { x: 45, y: 70 }, { x: 55, y: 70 }, { x: 50, y: 75 }, // Body
  { x: 50, y: 85 }, { x: 50, y: 95 }, { x: 48, y: 90 }, // One leg standing
  { x: 40, y: 65 }, { x: 30, y: 60 }, { x: 60, y: 65 }, { x: 70, y: 60 }, // Wings
];

// Owl (Broad head, compact body)
const OWL_SHAPE: Point[] = [
  { x: 45, y: 25 }, { x: 55, y: 25 }, { x: 42, y: 30 }, { x: 58, y: 30 }, { x: 50, y: 35 }, // Broad head
  { x: 50, y: 45 }, { x: 40, y: 55 }, { x: 60, y: 55 }, { x: 50, y: 70 }, // Compact body
  { x: 45, y: 75 }, { x: 55, y: 75 }, // Talons
  { x: 35, y: 40 }, { x: 25, y: 45 }, { x: 20, y: 55 }, // Left Wing
  { x: 65, y: 40 }, { x: 75, y: 45 }, { x: 80, y: 55 }, // Right Wing
];

// Falcon (Sharp wings, streamlined)
const FALCON_SHAPE: Point[] = [
  { x: 50, y: 25 }, { x: 48, y: 23 }, { x: 52, y: 23 }, // Head
  { x: 50, y: 35 }, { x: 45, y: 45 }, { x: 55, y: 45 }, { x: 50, y: 55 }, // Streamlined body
  { x: 50, y: 65 }, { x: 48, y: 75 }, { x: 52, y: 75 }, // Tail
  { x: 35, y: 35 }, { x: 20, y: 30 }, { x: 5, y: 40 }, // Left Sharp Wing
  { x: 65, y: 35 }, { x: 80, y: 30 }, { x: 95, y: 40 }, // Right Sharp Wing
];

// Godwit (Long beak, slender)
const GODWIT_SHAPE: Point[] = [
  { x: 50, y: 20 }, { x: 55, y: 18 }, { x: 60, y: 16 }, // Long beak
  { x: 50, y: 30 }, { x: 50, y: 40 }, // Neck
  { x: 50, y: 55 }, { x: 42, y: 60 }, { x: 58, y: 60 }, { x: 50, y: 70 }, // Body
  { x: 48, y: 80 }, { x: 52, y: 80 }, // Legs
  { x: 30, y: 45 }, { x: 15, y: 40 }, { x: 70, y: 45 }, { x: 85, y: 40 }, // Wings
];

// Knot (Compact, short beak)
const KNOT_SHAPE: Point[] = [
  { x: 50, y: 30 }, { x: 53, y: 28 }, // Head/Beak
  { x: 50, y: 40 }, { x: 42, y: 50 }, { x: 58, y: 50 }, { x: 50, y: 65 }, // Compact body
  { x: 48, y: 75 }, { x: 52, y: 75 }, // Legs
  { x: 35, y: 45 }, { x: 25, y: 50 }, { x: 65, y: 45 }, { x: 75, y: 50 }, // Wings
];

// Swallow (V-tail, sharp wings)
const SWALLOW_SHAPE: Point[] = [
  { x: 50, y: 25 }, { x: 49, y: 23 }, { x: 51, y: 23 }, // Head
  { x: 50, y: 35 }, { x: 46, y: 45 }, { x: 54, y: 45 }, { x: 50, y: 55 }, // Body
  { x: 45, y: 70 }, { x: 55, y: 70 }, { x: 42, y: 80 }, { x: 58, y: 80 }, // V-Tail
  { x: 35, y: 35 }, { x: 20, y: 30 }, { x: 5, y: 25 }, // Left Wing
  { x: 65, y: 35 }, { x: 80, y: 30 }, { x: 95, y: 25 }, // Right Wing
];

const FLOCK_SHAPE: Point[] = [
  { x: 50, y: 15 }, { x: 40, y: 25 }, { x: 60, y: 25 }, { x: 30, y: 35 }, { x: 50, y: 35 }, { x: 70, y: 35 },
  { x: 20, y: 50 }, { x: 40, y: 50 }, { x: 60, y: 50 }, { x: 80, y: 50 }, { x: 15, y: 65 }, { x: 35, y: 65 },
  { x: 55, y: 65 }, { x: 75, y: 65 }, { x: 10, y: 80 }, { x: 30, y: 80 }, { x: 50, y: 80 }, { x: 70, y: 80 },
  { x: 90, y: 80 }, { x: 45, y: 42 }, { x: 55, y: 42 }, { x: 25, y: 58 }, { x: 75, y: 58 },
  { x: 5, y: 50 }, { x: 95, y: 50 }, { x: 50, y: 5 }, { x: 50, y: 95 },
];

export const ParticleBird: React.FC<ParticleBirdProps> = ({ 
  isFlock = false, 
  color = '#FFFFFF', 
  size = 300,
  className,
  shapeType = 'default'
}) => {
  const points = useMemo(() => {
    if (isFlock) return FLOCK_SHAPE;
    switch (shapeType) {
      case 'tern': return TERN_SHAPE;
      case 'crane': return CRANE_SHAPE;
      case 'swallow': return SWALLOW_SHAPE;
      case 'stork': return STORK_SHAPE;
      case 'swan': return SWAN_SHAPE;
      case 'spoonbill': return SPOONBILL_SHAPE;
      case 'flamingo': return FLAMINGO_SHAPE;
      case 'owl': return OWL_SHAPE;
      case 'falcon': return FALCON_SHAPE;
      case 'godwit': return GODWIT_SHAPE;
      case 'knot': return KNOT_SHAPE;
      default: return TERN_SHAPE;
    }
  }, [isFlock, shapeType]);
  
  const [jitter, setJitter] = useState<Point[]>(points.map(() => ({ x: 0, y: 0 })));

  useEffect(() => {
    const interval = setInterval(() => {
      setJitter(points.map(() => ({
        x: (Math.random() - 0.5) * 2,
        y: (Math.random() - 0.5) * 2,
      })));
    }, 120);
    return () => clearInterval(interval);
  }, [points]);

  return (
    <div 
      className={className}
      style={{ width: size, height: size, position: 'relative' }}
    >
      <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
        <defs>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="0.8" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {points.map((p, i) => (
            <motion.circle
            key={i}
            initial={false}
            animate={{
              cx: p.x + (jitter[i]?.x || 0),
              cy: p.y + (jitter[i]?.y || 0),
              r: isFlock ? 0.5 : 0.8,
              opacity: isFlock ? 0.4 : 0.9,
            }}
            transition={{
              type: 'spring',
              stiffness: 80,
              damping: 20,
            }}
            fill={color}
            filter="url(#glow)"
          />
        ))}
      </svg>
    </div>
  );
};
