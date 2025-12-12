import { Drawable, ResolvedOptions, OpSet, Op } from './core';
import { RoughGenerator } from './generator';
import { RoughCanvas } from './canvas';
import { RoughSVG } from './svg';

export interface ExportOptions {
  includeMetadata?: boolean;
  precision?: number;
}

export interface JSONExport {
  version: string;
  shapes: Drawable[];
  metadata?: {
    width: number;
    height: number;
    backgroundColor?: string;
  };
}

export class ExportImport {

  constructor() {
    // 不需要存储generator，因为它只在构造函数中使用
  }

  // 导出为SVG
  exportSVG(shapes: Drawable[]): string {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    const roughSVG = new RoughSVG(svg);

    shapes.forEach((shape) => {
      const group = roughSVG.draw(shape);
      svg.appendChild(group);
    });

    return new XMLSerializer().serializeToString(svg);
  }

  // 导出为PNG
  exportPNG(canvas: HTMLCanvasElement, shapes: Drawable[]): Promise<string> {
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = canvas.width;
    tempCanvas.height = canvas.height;
    const tempRoughCanvas = new RoughCanvas(tempCanvas);

    shapes.forEach((shape) => {
      tempRoughCanvas.draw(shape);
    });

    return new Promise((resolve, reject) => {
      tempCanvas.toBlob((blob) => {
        if (blob) {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(blob);
        } else {
          reject(new Error('Failed to create PNG blob'));
        }
      }, 'image/png');
    });
  }

  // 导出为JSON
  exportJSON(shapes: Drawable[]): string {
    const exportData: JSONExport = {
      version: '1.0',
      shapes: shapes.map((shape) => this.serializeDrawable(shape)),
    };

    return JSON.stringify(exportData, null, 2);
  }

  // 从JSON导入
  importJSON(json: string): Drawable[] {
    const importData: JSONExport = JSON.parse(json);
    return importData.shapes.map((shape) => this.deserializeDrawable(shape));
  }

  private serializeDrawable(drawable: Drawable): Drawable {
    return JSON.parse(JSON.stringify(drawable));
  }

  private deserializeDrawable(serialized: any): Drawable {
    // 确保所有属性都存在
    const shape: Drawable = {
      shape: serialized.shape,
      options: this.deserializeOptions(serialized.options),
      sets: serialized.sets.map((set: any) => this.deserializeOpSet(set)),
    };

    return shape;
  }

  private deserializeOptions(serialized: any): ResolvedOptions {
    // 创建一个临时的generator来获取默认选项
    const tempGenerator = new RoughGenerator();
    return { ...tempGenerator.defaultOptions, ...serialized };
  }

  private deserializeOpSet(serialized: any): OpSet {
    return {
      type: serialized.type,
      ops: serialized.ops.map((op: any) => this.deserializeOp(op)),
      size: serialized.size,
      path: serialized.path,
    };
  }

  private deserializeOp(serialized: any): Op {
    return {
      op: serialized.op,
      data: serialized.data.map((d: any) => parseFloat(d)),
    };
  }
}
