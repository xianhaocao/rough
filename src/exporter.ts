import { Config, Drawable, ExportOptions, ExportedProject } from './core';
import { RoughGenerator } from './generator';

export class RoughExporter {
  private generator: RoughGenerator;

  constructor(config?: Config) {
    this.generator = new RoughGenerator(config);
  }

  // SVG导出
  exportSVG(shapes: Drawable[], options?: ExportOptions): string {
    const svgns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgns, 'svg');
    svg.setAttribute('xmlns', svgns);
    svg.setAttribute('version', '1.1');

    // 计算边界框
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    shapes.forEach(shape => {
      shape.sets.forEach(set => {
        set.ops.forEach(op => {
          if (op.op === 'move' || op.op === 'lineTo') {
            minX = Math.min(minX, op.data[0]);
            minY = Math.min(minY, op.data[1]);
            maxX = Math.max(maxX, op.data[0]);
            maxY = Math.max(maxY, op.data[1]);
          } else if (op.op === 'bcurveTo') {
            // 贝塞尔曲线的控制点
            minX = Math.min(minX, op.data[0], op.data[2], op.data[4]);
            minY = Math.min(minY, op.data[1], op.data[3], op.data[5]);
            maxX = Math.max(maxX, op.data[0], op.data[2], op.data[4]);
            maxY = Math.max(maxY, op.data[1], op.data[3], op.data[5]);
          }
        });
      });
    });

    const width = maxX - minX + 20; // 添加边距
    const height = maxY - minY + 20;

    svg.setAttribute('width', width.toString());
    svg.setAttribute('height', height.toString());
    svg.setAttribute('viewBox', `${minX - 10} ${minY - 10} ${width} ${height}`);

    // 如果有背景色，添加背景矩形
    if (options?.background) {
      const rect = document.createElementNS(svgns, 'rect');
      rect.setAttribute('x', (minX - 10).toString());
      rect.setAttribute('y', (minY - 10).toString());
      rect.setAttribute('width', width.toString());
      rect.setAttribute('height', height.toString());
      rect.setAttribute('fill', options.background);
      svg.appendChild(rect);
    }

    // 绘制所有形状
    shapes.forEach(shape => {
      const g = document.createElementNS(svgns, 'g');
      shape.sets.forEach(set => {
        const path = document.createElementNS(svgns, 'path');
        const d = this.generator.opsToPath(set);
        path.setAttribute('d', d);

        if (set.type === 'path') {
          path.setAttribute('stroke', shape.options.stroke);
          path.setAttribute('stroke-width', shape.options.strokeWidth.toString());
          path.setAttribute('fill', 'none');
          if (shape.options.strokeLineDash) {
            path.setAttribute('stroke-dasharray', shape.options.strokeLineDash.join(' ').trim());
          }
          if (shape.options.strokeLineDashOffset) {
            path.setAttribute('stroke-dashoffset', shape.options.strokeLineDashOffset.toString());
          }
        } else if (set.type === 'fillPath') {
          path.setAttribute('fill', shape.options.fill || 'none');
          path.setAttribute('stroke', 'none');
        } else if (set.type === 'fillSketch') {
          let fweight = shape.options.fillWeight;
          if (fweight < 0) {
            fweight = shape.options.strokeWidth / 2;
          }
          path.setAttribute('stroke', shape.options.fill || 'none');
          path.setAttribute('stroke-width', fweight.toString());
          path.setAttribute('fill', 'none');
          if (shape.options.fillLineDash) {
            path.setAttribute('stroke-dasharray', shape.options.fillLineDash.join(' ').trim());
          }
          if (shape.options.fillLineDashOffset) {
            path.setAttribute('stroke-dashoffset', shape.options.fillLineDashOffset.toString());
          }
        }

        g.appendChild(path);
      });
      svg.appendChild(g);
    });

    return new XMLSerializer().serializeToString(svg);
  }

  // PNG导出
  async exportPNG(shapes: Drawable[], options?: ExportOptions): Promise<string> {
    return new Promise((resolve, reject) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject('Canvas context not available');
        return;
      }

      // 计算边界框
      let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
      shapes.forEach(shape => {
        shape.sets.forEach(set => {
          set.ops.forEach(op => {
            if (op.op === 'move' || op.op === 'lineTo') {
              minX = Math.min(minX, op.data[0]);
              minY = Math.min(minY, op.data[1]);
              maxX = Math.max(maxX, op.data[0]);
              maxY = Math.max(maxY, op.data[1]);
            } else if (op.op === 'bcurveTo') {
              minX = Math.min(minX, op.data[0], op.data[2], op.data[4]);
              minY = Math.min(minY, op.data[1], op.data[3], op.data[5]);
              maxX = Math.max(maxX, op.data[0], op.data[2], op.data[4]);
              maxY = Math.max(maxY, op.data[1], op.data[3], op.data[5]);
            }
          });
        });
      });

      const resolution = options?.resolution || 1;
      const width = (maxX - minX + 20) * resolution;
      const height = (maxY - minY + 20) * resolution;

      canvas.width = width;
      canvas.height = height;

      // 设置背景
      if (options?.background) {
        ctx.fillStyle = options.background;
        ctx.fillRect(0, 0, width, height);
      }

      ctx.scale(resolution, resolution);
      ctx.translate(-minX + 10, -minY + 10);

      // 绘制所有形状
      shapes.forEach(shape => {
        shape.sets.forEach(set => {
          ctx.beginPath();
          set.ops.forEach(op => {
            if (op.op === 'move') {
              ctx.moveTo(op.data[0], op.data[1]);
            } else if (op.op === 'lineTo') {
              ctx.lineTo(op.data[0], op.data[1]);
            } else if (op.op === 'bcurveTo') {
              ctx.bezierCurveTo(op.data[0], op.data[1], op.data[2], op.data[3], op.data[4], op.data[5]);
            }
          });

          if (set.type === 'path') {
            ctx.strokeStyle = shape.options.stroke;
            ctx.lineWidth = shape.options.strokeWidth;
            if (shape.options.strokeLineDash) {
              ctx.setLineDash(shape.options.strokeLineDash);
              ctx.lineDashOffset = shape.options.strokeLineDashOffset || 0;
            }
            ctx.stroke();
          } else if (set.type === 'fillPath') {
            ctx.fillStyle = shape.options.fill || 'none';
            ctx.fill();
          } else if (set.type === 'fillSketch') {
            let fweight = shape.options.fillWeight;
            if (fweight < 0) {
              fweight = shape.options.strokeWidth / 2;
            }
            ctx.strokeStyle = shape.options.fill || 'none';
            ctx.lineWidth = fweight;
            if (shape.options.fillLineDash) {
              ctx.setLineDash(shape.options.fillLineDash);
              ctx.lineDashOffset = shape.options.fillLineDashOffset || 0;
            }
            ctx.stroke();
          }

          ctx.setLineDash([]);
        });
      });

      canvas.toBlob(blob => {
        if (blob) {
          const url = URL.createObjectURL(blob);
          resolve(url);
        } else {
          reject('Failed to create blob');
        }
      });
    });
  }

  // JSON导出
  exportJSON(shapes: Drawable[], options?: ExportOptions): string {
    const project: ExportedProject = {
      version: '1.0.0',
      shapes: shapes.map(shape => ({
        shape: shape.shape,
        options: shape.options,
        sets: shape.sets,
        metadata: options?.includeMetadata ? {
          timestamp: Date.now(),
          type: shape.shape
        } : undefined
      }))
    };

    return JSON.stringify(project, null, 2);
  }

  // JSON导入
  importJSON(json: string): ExportedProject {
    return JSON.parse(json);
  }

  // 从导出的项目中恢复Drawable对象
  restoreDrawables(project: ExportedProject): Drawable[] {
    return project.shapes.map(shape => ({
      shape: shape.shape,
      options: shape.options,
      sets: shape.sets
    }));
  }
}
