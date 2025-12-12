import { Drawable, Options, ResolvedOptions, OpSet, Op } from './core';
import { RoughGenerator } from './generator';
import { RoughCanvas } from './canvas';
import { RoughSVG } from './svg';

/**
 * Export/Import module for Rough.js
 * Provides functionality to export and import rough.js drawings in multiple formats
 */

export interface ExportOptions {
  format: 'svg' | 'png' | 'json';
  canvas?: HTMLCanvasElement;
  svg?: SVGSVGElement;
  scale?: number; // for PNG export
  transparent?: boolean; // for PNG export
}

export interface ExportResult {
  type: string;
  data: string | Blob;
  filename: string;
}

export interface ShapeMetadata {
  id: string;
  type: string;
  data: any;
  options: Options;
}

export interface CanvasState {
  version: string;
  width: number;
  height: number;
  shapes: ShapeMetadata[];
}

export class RoughExporter {
  private shapes: Drawable[] = [];
  private metadata: ShapeMetadata[] = [];

  constructor() {}

  /**
   * Add a shape to the exporter
   */
  addShape(drawable: Drawable, metadata?: Partial<ShapeMetadata>): string {
    const id = metadata?.id || `shape-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const shape: ShapeMetadata = {
      id,
      type: drawable.shape,
      data: this.extractShapeData(drawable),
      options: this.serializeOptions(drawable.options)
    };
    this.shapes.push(drawable);
    this.metadata.push(shape);
    return id;
  }

  /**
   * Remove a shape from the exporter
   */
  removeShape(id: string): boolean {
    const index = this.metadata.findIndex(s => s.id === id);
    if (index > -1) {
      this.metadata.splice(index, 1);
      this.shapes.splice(index, 1);
      return true;
    }
    return false;
  }

  /**
   * Clear all shapes
   */
  clear(): void {
    this.shapes = [];
    this.metadata = [];
  }

  /**
   * Export all shapes in the specified format
   */
  export(options: ExportOptions): ExportResult {
    switch (options.format) {
      case 'svg':
        return this.exportSVG(options);
      case 'png':
        return this.exportPNG(options);
      case 'json':
        return this.exportJSON(options);
      default:
        throw new Error(`Unsupported export format: ${options.format}`);
    }
  }

  /**
   * Export to SVG format
   */
  private exportSVG(options: ExportOptions): ExportResult {
    const svgNS = 'http://www.w3.org/2000/svg';
    const doc = options.svg?.ownerDocument || window.document;
    const svg = doc.createElementNS(svgNS, 'svg');
    
    // Get dimensions
    const width = options.canvas?.width || options.svg?.getAttribute('width') || '800';
    const height = options.canvas?.height || options.svg?.getAttribute('height') || '600';
    
    svg.setAttribute('xmlns', svgNS);
    svg.setAttribute('width', String(width));
    svg.setAttribute('height', String(height));
    svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
    
    // Create SVG renderer
    const roughSVG = new RoughSVG(svg);
    
    // Draw all shapes
    for (const drawable of this.shapes) {
      const g = roughSVG.draw(drawable);
      svg.appendChild(g);
    }
    
    // Serialize SVG to string
    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(svg);
    
    return {
      type: 'svg',
      data: svgString,
      filename: `rough-export-${Date.now()}.svg`
    };
  }

  /**
   * Export to PNG format
   */
  private exportPNG(options: ExportOptions): ExportResult {
    if (!options.canvas) {
      throw new Error('Canvas element is required for PNG export');
    }
    
    const scale = options.scale || 1;
    const originalWidth = options.canvas.width;
    const originalHeight = options.canvas.height;
    const scaledWidth = originalWidth * scale;
    const scaledHeight = originalHeight * scale;
    
    // Create a temporary canvas for high-resolution export
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = scaledWidth;
    tempCanvas.height = scaledHeight;
    const tempCtx = tempCanvas.getContext('2d')!;
    
    // Set scale
    tempCtx.scale(scale, scale);
    
    // Create canvas renderer
    const roughCanvas = new RoughCanvas(options.canvas);
    
    // Draw all shapes
    for (const drawable of this.shapes) {
      roughCanvas.draw(drawable);
    }
    
    // Export as PNG
    const dataURL = tempCanvas.toDataURL('image/png', 1.0);
    
    // Restore original canvas
    options.canvas.width = originalWidth;
    options.canvas.height = originalHeight;
    
    return {
      type: 'png',
      data: dataURL,
      filename: `rough-export-${Date.now()}.png`
    };
  }

  /**
   * Export to JSON format
   */
  private exportJSON(options: ExportOptions): ExportResult {
    const canvasState: CanvasState = {
      version: '1.0',
      width: options.canvas?.width || options.svg?.getAttribute('width') as any || 800,
      height: options.canvas?.height || options.svg?.getAttribute('height') as any || 600,
      shapes: this.metadata
    };
    
    const jsonString = JSON.stringify(canvasState, null, 2);
    
    return {
      type: 'json',
      data: jsonString,
      filename: `rough-export-${Date.now()}.json`
    };
  }

  /**
   * Import from JSON format
   */
  import(jsonData: string | CanvasState, generator: RoughGenerator): Drawable[] {
    const canvasState: CanvasState = typeof jsonData === 'string' ? JSON.parse(jsonData) : jsonData;
    
    const drawables: Drawable[] = [];
    
    for (const shapeMeta of canvasState.shapes) {
      try {
        const drawable = this.createDrawable(generator, shapeMeta);
        drawables.push(drawable);
      } catch (error) {
        console.warn(`Failed to import shape ${shapeMeta.id}:`, error);
      }
    }
    
    return drawables;
  }

  /**
   * Create a Drawable from metadata
   */
  private createDrawable(generator: RoughGenerator, shapeMeta: ShapeMetadata): Drawable {
    const options = shapeMeta.options;
    
    switch (shapeMeta.type) {
      case 'line':
        return generator.line(shapeMeta.data.x1, shapeMeta.data.y1, shapeMeta.data.x2, shapeMeta.data.y2, options);
      case 'rectangle':
        return generator.rectangle(shapeMeta.data.x, shapeMeta.data.y, shapeMeta.data.width, shapeMeta.data.height, options);
      case 'ellipse':
        return generator.ellipse(shapeMeta.data.x, shapeMeta.data.y, shapeMeta.data.width, shapeMeta.data.height, options);
      case 'circle':
        return generator.circle(shapeMeta.data.x, shapeMeta.data.y, shapeMeta.data.diameter, options);
      case 'polygon':
        return generator.polygon(shapeMeta.data.points, options);
      case 'linearPath':
        return generator.linearPath(shapeMeta.data.points, options);
      case 'arc':
        return generator.arc(shapeMeta.data.x, shapeMeta.data.y, shapeMeta.data.width, shapeMeta.data.height, shapeMeta.data.start, shapeMeta.data.stop, shapeMeta.data.closed, options);
      case 'curve':
        return generator.curve(shapeMeta.data.points, options);
      case 'path':
        return generator.path(shapeMeta.data.d, options);
      default:
        throw new Error(`Unsupported shape type: ${shapeMeta.type}`);
    }
  }

  /**
   * Extract shape data from Drawable
   */
  private extractShapeData(drawable: Drawable): any {
    // This is a simplified version - in a real implementation, you'd need to extract actual shape parameters
    // For now, we'll store the serialized ops
    return {
      ops: drawable.sets.map(set => this.serializeOpSet(set))
    };
  }

  /**
   * Serialize OpSet for JSON export
   */
  private serializeOpSet(opSet: OpSet): any {
    return {
      type: opSet.type,
      ops: opSet.ops.map(op => this.serializeOp(op)),
      size: opSet.size,
      path: opSet.path
    };
  }

  /**
   * Serialize Op for JSON export
   */
  private serializeOp(op: Op): any {
    return {
      op: op.op,
      data: op.data
    };
  }

  /**
   * Serialize options for JSON export
   */
  private serializeOptions(options: ResolvedOptions): Options {
    // Exclude non-serializable properties like randomizer
    const serializable: Options = {};
    // List of all serializable options
    const serializableKeys: Array<keyof Options> = [
      'maxRandomnessOffset', 'roughness', 'bowing', 'stroke', 'strokeWidth',
      'curveFitting', 'curveTightness', 'curveStepCount', 'fill', 'fillStyle',
      'fillWeight', 'hachureAngle', 'hachureGap', 'simplification', 'dashOffset',
      'dashGap', 'zigzagOffset', 'seed', 'strokeLineDash', 'strokeLineDashOffset',
      'fillLineDash', 'fillLineDashOffset', 'disableMultiStroke', 'disableMultiStrokeFill',
      'preserveVertices', 'fixedDecimalPlaceDigits', 'fillShapeRoughnessGain'
    ];
    
    for (const key of serializableKeys) {
      if (options[key] !== undefined) {
        serializable[key] = options[key] as any;
      }
    }
    return serializable;
  }
}

/**
 * Helper function to download export result
 */
export function downloadExport(result: ExportResult): void {
  const a = document.createElement('a');
  a.href = result.type === 'png' ? result.data as string : 'data:text/plain;charset=utf-8,' + encodeURIComponent(result.data as string);
  a.download = result.filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}
