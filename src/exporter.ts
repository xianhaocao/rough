import { Config, Options, Drawable, SVGNS } from './core';
import { RoughCanvas } from './canvas';
import { RoughSVG } from './svg';
import { RoughGenerator } from './generator';

interface ExportOptions {
  background?: string;
  scale?: number;
  includeMetadata?: boolean;
}

export interface ShapeRecord {
  id: string;
  type: string;
  x1?: number;
  y1?: number;
  x2?: number;
  y2?: number;
  width?: number;
  height?: number;
  points?: [number, number][];
  d?: string;
  start?: number;
  end?: number;
  closed?: boolean;
  options: Options;
}

export interface CanvasState {
  version: string;
  width: number;
  height: number;
  shapes: ShapeRecord[];
}

export class RoughExporter {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private svg: SVGSVGElement;
  private rc: RoughCanvas;
  private generator: RoughGenerator;
  private shapes: ShapeRecord[] = [];

  constructor(width: number, height: number, config?: Config) {
    this.canvas = document.createElement('canvas');
    this.canvas.width = width;
    this.canvas.height = height;
    this.ctx = this.canvas.getContext('2d')!;
    this.rc = new RoughCanvas(this.canvas, config);
    this.generator = this.rc.generator;
    
    this.svg = document.createElementNS(SVGNS, 'svg');
    this.svg.setAttribute('width', width.toString());
    this.svg.setAttribute('height', height.toString());
  }

  // 添加形状
  addShape(shape: ShapeRecord): void {
    this.shapes.push(shape);
  }

  // 绘制所有形状
  draw(): void {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    for (const shape of this.shapes) {
      const drawable = this.createDrawable(shape);
      this.rc.draw(drawable);
    }
  }

  // 创建Drawable
  private createDrawable(shape: ShapeRecord): Drawable {
    switch (shape.type) {
      case 'line':
        return this.generator.line(shape.x1!, shape.y1!, shape.x2!, shape.y2!, shape.options);
      case 'rectangle':
        return this.generator.rectangle(shape.x1!, shape.y1!, shape.width!, shape.height!, shape.options);
      case 'circle':
        return this.generator.circle(shape.x1!, shape.y1!, shape.width!, shape.options);
      case 'ellipse':
        return this.generator.ellipse(shape.x1!, shape.y1!, shape.width!, shape.height!, shape.options);
      case 'polygon':
        return this.generator.polygon(shape.points!, shape.options);
      case 'linearPath':
        return this.generator.linearPath(shape.points!, shape.options);
      case 'curve':
        return this.generator.curve(shape.points!, shape.options);
      case 'path':
        return this.generator.path(shape.d!, shape.options);
      case 'arc':
        return this.generator.arc(shape.x1!, shape.y1!, shape.width!, shape.height!, shape.start!, shape.end!, shape.closed!, shape.options);
      default:
        throw new Error('Unknown shape type');
    }
  }

  // 导出SVG
  exportSVG(): string {
    // 清空SVG
    while (this.svg.firstChild) {
      this.svg.removeChild(this.svg.firstChild);
    }
    
    // 绘制所有形状到SVG
    for (const shape of this.shapes) {
      const drawable = this.createDrawable(shape);
      const svgElement = new RoughSVG(this.svg).draw(drawable);
      this.svg.appendChild(svgElement);
    }
    
    return new XMLSerializer().serializeToString(this.svg);
  }

  // 导出PNG
  exportPNG(options?: { background?: string; scale?: number }): string {
    const scale = options?.scale || 1;
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = this.canvas.width * scale;
    tempCanvas.height = this.canvas.height * scale;
    const tempCtx = tempCanvas.getContext('2d')!;
    
    // 缩放
    tempCtx.scale(scale, scale);
    
    // 背景
    if (options?.background) {
      tempCtx.fillStyle = options.background;
      tempCtx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    }
    
    // 绘制
    tempCtx.drawImage(this.canvas, 0, 0);
    
    return tempCanvas.toDataURL('image/png');
  }

  // 导出JSON
  exportJSON(): string {
    const canvasState: CanvasState = {
      version: '1.0',
      width: this.canvas.width,
      height: this.canvas.height,
      shapes: this.shapes
    };
    
    return JSON.stringify(canvasState, null, 2);
  }

  // 导入JSON
  importJSON(json: string): void {
    const canvasState: CanvasState = JSON.parse(json);
    this.canvas.width = canvasState.width;
    this.canvas.height = canvasState.height;
    this.shapes = canvasState.shapes;
    this.draw();
  }

  // 下载导出文件
  download(type: 'svg' | 'png' | 'json', options?: ExportOptions): void {
    let data: string;
    let filename: string;
    let mimeType: string;
    
    switch (type) {
      case 'svg':
        data = this.exportSVG();
        filename = 'roughjs-export.svg';
        mimeType = 'image/svg+xml';
        break;
      case 'png':
        data = this.exportPNG(options);
        filename = 'roughjs-export.png';
        mimeType = 'image/png';
        break;
      case 'json':
        data = this.exportJSON();
        filename = 'roughjs-export.json';
        mimeType = 'application/json';
        break;
      default:
        throw new Error('Unknown export type');
    }
    
    const blob = new Blob([data], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }
}
