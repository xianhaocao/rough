# Rough.js Export Import功能

## 功能概述
ExportImport类提供了Rough.js图形的多格式导出导入功能，支持以下格式：

1. SVG - 可缩放矢量图形
2. PNG - 便携式网络图形
3. JSON - JavaScript对象表示法

## 使用方法

### 1. 创建ExportImport实例
```javascript
const rough = require('roughjs');
const exporter = rough.exportImport();
```

### 2. 导出为SVG
```javascript
// 创建一个generator
const generator = rough.generator();

// 生成图形
const rectangle = generator.rectangle(10, 10, 100, 100);
const circle = generator.circle(300, 100, 80);

// 导出为SVG
const svg = exporter.exportSVG([rectangle, circle]);
console.log(svg);
```

### 3. 导出为PNG
```javascript
const canvas = document.getElementById('canvas');
const rc = rough.canvas(canvas);

// 绘制图形
rc.rectangle(50, 50, 200, 100, { fill: 'red' });
rc.circle(300, 100, 80, { fill: 'blue' });

// 导出为PNG
exporter.exportPNG(canvas, [rectangle, circle]).then((dataUrl) => {
  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = 'rough-export.png';
  a.click();
});
```

### 4. 导出为JSON
```javascript
// 导出为JSON
const json = exporter.exportJSON([rectangle, circle]);
console.log(json);
```

### 5. 从JSON导入
```javascript
// 从JSON导入
const importedShapes = exporter.importJSON(json);
console.log(importedShapes);
```

## API文档

### ExportImport类
```typescript
class ExportImport {
  exportSVG(shapes: Drawable[]): string;
  exportPNG(canvas: HTMLCanvasElement, shapes: Drawable[]): Promise<string>;
  exportJSON(shapes: Drawable[]): string;
  importJSON(json: string): Drawable[];
}
```

### Drawable接口
```typescript
interface Drawable {
  shape: string;
  options: Options;
  sets: OperationSet[];
}
```

### Options接口
Options接口包含Rough.js图形的所有配置选项，如roughness、bowing、strokeWidth等。

### OperationSet接口
OperationSet接口包含Rough.js图形的所有操作，如move、line、bcurveTo等。

## 示例

### 完整示例
```javascript
const rough = require('roughjs');

// 创建一个generator
const generator = rough.generator();

// 创建一个ExportImport实例
const exporter = rough.exportImport();

// 生成图形
const rectangle = generator.rectangle(10, 10, 100, 100);
const circle = generator.circle(300, 100, 80);

// 导出为JSON
const json = exporter.exportJSON([rectangle, circle]);
console.log(json);

// 从JSON导入
const importedShapes = exporter.importJSON(json);
console.log(importedShapes);

// 导出为SVG
const svg = exporter.exportSVG(importedShapes);
console.log(svg);
```

## 注意事项

1. exportPNG方法依赖于浏览器中的canvas和document对象，不能在Node.js环境中使用。
2. 导出的SVG和PNG文件可以直接保存到本地或嵌入到网页中。
3. 导出的JSON文件可以用于保存图形状态，以便后续加载和编辑。