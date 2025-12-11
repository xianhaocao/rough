import { Canvas, Shape, Group } from 'rough-react';
import { useState } from 'react';

function App() {
  const [roughness, setRoughness] = useState(1.0);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Rough React Example</h1>
      <div style={{ marginBottom: '20px' }}>
        <label>
          Roughness: {roughness.toFixed(2)}
          <input
            type="range"
            min="0"
            max="3"
            step="0.1"
            value={roughness}
            onChange={(e) => setRoughness(parseFloat(e.target.value))}
            style={{ marginLeft: '10px', width: '200px' }}
          />
        </label>
      </div>
      
      <Canvas width={1000} height={600} options={{ roughness }}>
        {/* Simple shapes */}
        <Shape
          type="rectangle"
          x={50}
          y={50}
          width={200}
          height={100}
          fill="#ff6b6b"
          stroke="#333"
          strokeWidth={2}
          fillStyle="hachure"
        />

        <Shape
          type="circle"
          x={350}
          y={100}
          diameter={150}
          fill="#4ecdc4"
          fillStyle="solid"
          strokeWidth={3}
        />

        <Shape
          type="ellipse"
          x={600}
          y={100}
          width={200}
          height={100}
          fill="#ffe66d"
          fillStyle="zigzag"
        />

        {/* Group with transformation */}
        <Group x={150} y={250} rotation={0.2} scale={1.2}>
          <Shape
            type="polygon"
            points={[
              { x: 0, y: 0 },
              { x: 100, y: 0 },
              { x: 100, y: 100 },
              { x: 50, y: 150 },
              { x: 0, y: 100 }
            ]}
            fill="#95e1d3"
            stroke="#333"
          />
        </Group>

        {/* Line and arc */}
        <Shape
          type="line"
          x1={50}
          y1={500}
          x2={950}
          y2={500}
          strokeWidth={3}
          stroke="#999"
        />

        <Shape
          type="arc"
          x={800}
          y={100}
          width={150}
          height={150}
          start={0}
          stop={Math.PI}
          closed={true}
          fill="#f38181"
        />

        {/* Custom path */}
        <Shape
          type="path"
          d="M700 300 C 750 250, 850 350, 900 300 S 1050 150, 1000 200"
          stroke="#3aafa9"
          strokeWidth={4}
          fill="none"
        />
      </Canvas>
    </div>
  );
}

export default App;
