import React, { useContext, useEffect, useRef } from 'react';
import { CanvasContext } from './CanvasContext';
import type { RoughCanvas } from '../../../src/canvas';
import type { Canvas } from 'roughjs/bin/canvas';
import type { Drawable } from '../../../src/core';

export interface GroupProps {
  x?: number;
  y?: number;
  rotation?: number;
  scale?: number | [number, number];
  children?: React.ReactNode;
}

const Group: React.FC<GroupProps> = ({ 
  x = 0, 
  y = 0, 
  rotation = 0,
  scale = 1,
  children 
}) => {
  const roughCanvas = useContext(CanvasContext);
  const canvasRef = useRef<Canvas | null>(null);

  useEffect(() => {
    if (!roughCanvas) return;

    roughCanvas.save();
    
    // Apply transformations
    if (props.x || props.y) {
      roughCanvas.translate(props.x || 0, props.y || 0);
    }
    
    if (props.rotation) {
      roughCanvas.rotate(props.rotation);
    }
    
    if (props.scale) {
      roughCanvas.scale(props.scale, props.scale);
    }

    canvasRef.current = roughCanvas;
  }, [roughCanvas, props.x, props.y, props.rotation, props.scale]);

  useEffect(() => {
    return () => {
      if (canvasRef.current) {
        canvasRef.current.restore();
      }
    };
  }, []);

  return <>{children}</>;
};

Group.displayName = 'RoughGroup';

export default Group;
