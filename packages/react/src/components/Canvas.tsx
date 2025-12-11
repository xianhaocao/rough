import React, { useEffect, useRef, useState } from 'react';
import rough from 'roughjs';
import type { RoughElement } from '../types';
import type { Options } from 'roughjs';

export interface CanvasProps {
  width: number;
  height: number;
  options?: Options;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}

export const Canvas: React.FC<CanvasProps> = ({ width, height, options, children, style }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [surface, setSurface] = useState<any>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const roughCanvas = rough.canvas(canvas);
    setSurface(roughCanvas);

    return () => {
      setSurface(null);
    };
  }, []);

  useEffect(() => {
    if (!surface) return;

    // Clear canvas
    const canvas = surface.canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Render children
    if (children) {
      // We'll implement child rendering logic in subsequent steps
    }
  }, [surface, children, options]);

  return React.createElement('canvas', { ref: canvasRef, width, height, style });
};
