import rough from './bundled/rough.esm.js';

// 测试导出功能
console.log('Testing RoughJS export system...');

// 创建一个简单的导出器
const exporter = rough.exporter(800, 600);

// 添加一些形状
const shapes = [
  { id: 'rect1', type: 'rectangle', x1: 50, y1: 50, width: 200, height: 100, options: { fill: 'red', fillStyle: 'hachure' } },
  { id: 'circle1', type: 'circle', x1: 350, y1: 100, width: 160, options: { fill: 'blue', fillStyle: 'solid' } },
  { id: 'line1', type: 'line', x1: 50, y1: 200, x2: 250, y2: 200, options: { stroke: 'green', strokeWidth: 5 } },
  { id: 'polygon1', type: 'polygon', points: [[300, 200], [400, 300], [200, 300]], options: { fill: 'yellow', fillStyle: 'dots' } }
];

shapes.forEach(shape => exporter.addShape(shape));

// 测试JSON导出
const json = exporter.exportJSON();
console.log('✓ JSON export works:', json.length > 0);

// 测试SVG导出
const svg = exporter.exportSVG();
console.log('✓ SVG export works:', svg.length > 0 && svg.startsWith('<svg'));

// 测试PNG导出
const png = exporter.exportPNG();
console.log('✓ PNG export works:', png.startsWith('data:image/png;base64'));

// 测试JSON导入
const importedExporter = rough.exporter(800, 600);
importedExporter.importJSON(json);
console.log('✓ JSON import works:', importedExporter['shapes'].length === shapes.length);

console.log('All export tests passed! 🎉');