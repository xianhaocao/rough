// 测试ExportImport类的功能
const rough = require('../bundled/rough.cjs.js');
const fs = require('fs');

// 创建一个generator
const generator = rough.generator();

// 创建一个ExportImport实例
const exporter = rough.exportImport();

// 生成一个矩形
const rectangle = generator.rectangle(10, 10, 100, 100);

// 导出为JSON
const json = exporter.exportJSON([rectangle]);
console.log('JSON导出成功:', json);

// 导入JSON
const importedShapes = exporter.importJSON(json);
console.log('JSON导入成功:', importedShapes);

console.log('JSON导出导入功能测试成功!')