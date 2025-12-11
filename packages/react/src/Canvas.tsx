import React, { useEffect, useRef, useState, useImperativeHandle, forwardRef } from 'react';
import rough from 'roughjs';
import type { RoughCanvas } from '../../../src/canvas';
import type { Config, Options, Drawable } from '../../../src/core';
import type { RoughConfig } from '../../shared/types'

export interface CanvasProps extends React.HTMLProps<HTMLCanvasElement> {
  width?: number | string;
  height?: number | string;
  options?: RoughConfig;
  onReady?: (canvas: RoughCanvas) => void;
}

export interface CanvasHandle {
  roughCanvas: RoughCanvas | null;
  getContext: () => CanvasRenderingContext2D | null;
  redraw: () => void;
}

const Canvas = forwardRef<CanvasHandle, CanvasProps>((props, ref) => {
  const { 
    width = 800, 
    height = 600, 
    options, 
    onReady,
    children,
    style,
    ...rest
  } = props;
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const roughCanvasRef = useRef<RoughCanvas | null>(null);
  const [, forceUpdate] = useState({});

  useEffect(() => {
    if (!canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const config: Config = options ? { options } : {};
    const rc = rough.canvas(canvas, config);
    roughCanvasRef.current = rc;
    
    onReady?.(rc);
    
    return () => {
      roughCanvasRef.current = null;
    };
  }, [options, onReady]);

  useImperativeHandle(ref, () => ({
    roughCanvas: roughCanvasRef.current,
    getContext: () => canvasRef.current ? canvasRef.current.getContext('2d') : null,
    redraw: () => forceUpdate({})
  }));

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      style={{
        display: 'block',
        ...style
      }}
      {...rest}
    >
      {children}
    </canvas>
  );
});

Canvas.displayName = 'RoughCanvas';

export default Canvas;
