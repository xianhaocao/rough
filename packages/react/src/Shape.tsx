import React, { useEffect, useRef, useContext } from 'react';
import type { Drawable } from '../../../src/core';
import type { ShapeProps } from '../../shared/types';
import { CanvasContext } from './CanvasContext';

export interface ShapeComponentProps extends ShapeProps {
  onClick?: React.MouseEventHandler<HTMLCanvasElement>;
  onMouseEnter?: React.MouseEventHandler<HTMLCanvasElement>;
  onMouseLeave?: React.MouseEventHandler<HTMLCanvasElement>;
  onMouseDown?: React.MouseEventHandler<HTMLCanvasElement>;
  onMouseUp?: React.MouseEventHandler<HTMLCanvasElement>;
}

const Shape: React.FC<ShapeComponentProps> = (props) => {
  const {
    type,
    onClick,
    onMouseEnter,
    onMouseLeave,
    onMouseDown,
    onMouseUp,
    ...shapeProps
  } = props;
  
  const roughCanvas = useContext(CanvasContext);
  const drawableRef = useRef<Drawable | null>(null);

  useEffect(() => {
    if (!roughCanvas) return;

    let drawable: Drawable;
    const gen = roughCanvas.generator;

    switch (type) {
      case 'line':
        drawable = gen.line(
          shapeProps.x1 || 0,
          shapeProps.y1 || 0,
          shapeProps.x2 || 100,
          shapeProps.y2 || 100,
          shapeProps
        );
        break;
      case 'rectangle':
        drawable = gen.rectangle(
          shapeProps.x || 0,
          shapeProps.y || 0,
          shapeProps.width || 100,
          shapeProps.height || 100,
          shapeProps
        );
        break;
      case 'ellipse':
        drawable = gen.ellipse(
          shapeProps.x || 0,
          shapeProps.y || 0,
          shapeProps.width || 100,
          shapeProps.height || 50,
          shapeProps
        );
        break;
      case 'circle':
        drawable = gen.circle(
          shapeProps.x || 0,
          shapeProps.y || 0,
          shapeProps.diameter || 100,
          shapeProps
        );
        break;
      case 'linearPath':
        drawable = gen.linearPath(
          shapeProps.points as [number, number][],
          shapeProps
        );
        break;
      case 'polygon':
          drawable = gen.polygon(
            shapeProps.points as [number, number][],
            shapeProps
          );
          break;
      case 'arc':
        drawable = gen.arc(
          shapeProps.x || 0,
          shapeProps.y || 0,
          shapeProps.width || 100,
          shapeProps.height || 50,
          shapeProps.start || 0,
          shapeProps.stop || Math.PI / 2,
          shapeProps.closed || false,
          shapeProps
        );
        break;
      case 'curve':
        drawable = gen.curve(
          shapeProps.points || [],
          shapeProps
        );
        break;
      case 'path':
        drawable = gen.path(
          shapeProps.d || '',
          shapeProps
        );
        break;
      default:
        throw new Error(`Unsupported shape type: ${type}`);
    }

    drawableRef.current = drawable;
    roughCanvas.draw(drawable);

    return () => {
      drawableRef.current = null;
    };
  }, [roughCanvas, props]);

  return null;
};

Shape.displayName = 'RoughShape';

export default Shape;
