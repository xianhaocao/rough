import React, { createContext, useContext, ReactNode } from 'react';
import type { RoughCanvas } from '../../../src/canvas';

export const CanvasContext = createContext<RoughCanvas | null>(null);

export interface CanvasProviderProps {
  roughCanvas: RoughCanvas;
  children: ReactNode;
}

export const CanvasProvider: React.FC<CanvasProviderProps> = ({ roughCanvas, children }) => {
  return (
    <CanvasContext.Provider value={roughCanvas}>
      {children}
    </CanvasContext.Provider>
  );
};

export const useRoughCanvas = () => {
  const context = useContext(CanvasContext);
  if (!context) {
    throw new Error('useRoughCanvas must be used within a CanvasProvider');
  }
  return context;
};
