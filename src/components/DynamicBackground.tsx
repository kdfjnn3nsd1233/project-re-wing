import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import { BackgroundType } from '../types';

interface DynamicBackgroundProps {
  type: BackgroundType;
  isNight: boolean;
}

export const DynamicBackground: React.FC<DynamicBackgroundProps> = ({ type, isNight }) => {
  const colors = useMemo(() => {
    if (isNight) {
      return {
        top: '#050A18',
        bottom: '#0A1931',
        accent: '#183153',
        glow: 'rgba(44, 116, 179, 0.15)'
      };
    }

    switch (type) {
      case 'ocean':
        return {
          top: '#0A2647',
          bottom: '#144272',
          accent: '#205295',
          glow: 'rgba(44, 116, 179, 0.2)'
        };
      case 'wetland':
        return {
          top: '#0A1F1F',
          bottom: '#143D3D',
          accent: '#205C5C',
          glow: 'rgba(32, 92, 92, 0.2)'
        };
      case 'breeding':
        return {
          top: '#1A1A1A',
          bottom: '#2D2D2D',
          accent: '#404040',
          glow: 'rgba(255, 255, 255, 0.05)'
        };
      case 'tropical':
        return {
          top: '#0A1A1F',
          bottom: '#14323D',
          accent: '#204C5C',
          glow: 'rgba(32, 76, 92, 0.2)'
        };
      default:
        return {
          top: '#000000',
          bottom: '#0A1931',
          accent: '#144272',
          glow: 'rgba(44, 116, 179, 0.1)'
        };
    }
  }, [type, isNight]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Base Gradient */}
      <motion.div 
        className="absolute inset-0 transition-colors duration-1000"
        style={{ 
          background: `linear-gradient(to bottom, ${colors.top}, ${colors.bottom})` 
        }}
      />

      {/* Atmospheric Glow */}
      <div 
        className="absolute inset-0 transition-colors duration-1000"
        style={{ 
          background: `radial-gradient(circle at 50% 50%, ${colors.glow} 0%, transparent 70%)` 
        }}
      />

      {/* Animated Elements based on type */}
      {type === 'ocean' && (
        <div className="absolute inset-0 opacity-20">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-[200%] h-1 bg-white/10 blur-sm"
              style={{ top: `${30 + i * 20}%`, left: '-50%' }}
              animate={{ 
                x: ['-10%', '10%', '-10%'],
                opacity: [0.1, 0.3, 0.1]
              }}
              transition={{ 
                duration: 10 + i * 2, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
            />
          ))}
        </div>
      )}

      {type === 'wetland' && (
        <div className="absolute inset-0 opacity-20">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-0.5 h-32 bg-white/10 blur-[1px]"
              style={{ 
                bottom: '-10%', 
                left: `${i * 10 + Math.random() * 5}%`,
                transformOrigin: 'bottom'
              }}
              animate={{ 
                rotate: [-2, 2, -2],
                scaleY: [1, 1.1, 1]
              }}
              transition={{ 
                duration: 4 + Math.random() * 2, 
                repeat: Infinity, 
                ease: "easeInOut",
                delay: i * 0.2
              }}
            />
          ))}
        </div>
      )}

      {type === 'breeding' && (
        <div className="absolute inset-0 opacity-20">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full blur-[1px]"
              style={{ 
                top: `${Math.random() * 100}%`, 
                left: `${Math.random() * 100}%` 
              }}
              animate={{ 
                y: ['0%', '100%'],
                x: [`${Math.random() * 20}%`, `${Math.random() * -20}%`],
                opacity: [0, 1, 0]
              }}
              transition={{ 
                duration: 5 + Math.random() * 5, 
                repeat: Infinity, 
                ease: "linear",
                delay: Math.random() * 5
              }}
            />
          ))}
        </div>
      )}

      {type === 'tropical' && (
        <div className="absolute inset-0 opacity-10">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-64 h-64 bg-white/10 blur-3xl rounded-full"
              style={{ 
                top: `${Math.random() * 100}%`, 
                left: `${Math.random() * 100}%` 
              }}
              animate={{ 
                scale: [1, 1.5, 1],
                opacity: [0.1, 0.3, 0.1]
              }}
              transition={{ 
                duration: 10 + Math.random() * 10, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
            />
          ))}
        </div>
      )}

      {/* Celestial Elements */}
      {isNight ? (
        <div className="absolute inset-0">
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-0.5 h-0.5 bg-white rounded-full"
              style={{ 
                top: `${Math.random() * 70}%`, 
                left: `${Math.random() * 100}%` 
              }}
              animate={{ 
                opacity: [0.1, 0.6, 0.1],
                scale: [0.8, 1.2, 0.8]
              }}
              transition={{ 
                duration: 3 + Math.random() * 4, 
                repeat: Infinity, 
                ease: "easeInOut",
                delay: Math.random() * 10
              }}
            />
          ))}
          <motion.div 
            className="absolute top-24 right-16 w-20 h-20 rounded-full bg-white/10 blur-2xl"
            animate={{ 
              opacity: [0.2, 0.4, 0.2],
              y: [0, -5, 0]
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="absolute top-24 right-16 w-12 h-12 rounded-full bg-white/20 blur-md shadow-[0_0_40px_rgba(255,255,255,0.1)]" />
        </div>
      ) : (
        <div className="absolute inset-0">
          <motion.div 
            className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-white/5 blur-[100px]"
            animate={{ 
              scale: [1, 1.1, 1],
              opacity: [0.05, 0.15, 0.05]
            }}
            transition={{ duration: 10, repeat: Infinity }}
          />
          <motion.div 
            className="absolute top-16 right-16 w-16 h-16 rounded-full bg-white/10 blur-xl"
            animate={{ 
              scale: [1, 1.05, 1],
              opacity: [0.1, 0.2, 0.1]
            }}
            transition={{ duration: 8, repeat: Infinity }}
          />
        </div>
      )}

      {/* Atmospheric Mist/Clouds */}
      <div className="absolute inset-0 opacity-30">
        <motion.div 
          className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/40 to-transparent"
          animate={{ opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 12, repeat: Infinity }}
        />
      </div>

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]" />
    </div>
  );
};
