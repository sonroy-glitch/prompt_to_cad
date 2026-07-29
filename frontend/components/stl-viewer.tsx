'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { RotateCcw, Download, Eye, EyeOff } from 'lucide-react';

export function STLViewer() {
  
  const [wireframe, setWireframe] = useState(false);
  const cameraRef = useRef<any>(null);

  const resetCamera = () => {
    if (cameraRef.current) {
      cameraRef.current.position.set(0, 0, 50);
      cameraRef.current.lookAt(0, 0, 0);
    }
  };

  const downloadSTL = () => {
    // Create a simple cube geometry as placeholder
    const geometry = new (require('three').BoxGeometry)(10, 10, 10);
    const stl = geometryToSTL(geometry);
    const blob = new Blob([stl], { type: 'application/octet-stream' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'model.stl';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full h-full flex flex-col bg-black">
      <div className="flex items-center justify-between p-4 border-b border-gray-800">
        <h3 className="text-sm font-semibold text-white">3D Model Viewer</h3>
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => setWireframe(!wireframe)}
            className="h-8 px-3"
          >
            {wireframe ? (
              <Eye className="w-4 h-4" />
            ) : (
              <EyeOff className="w-4 h-4" />
            )}
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={resetCamera}
            className="h-8 px-3"
          >
            <RotateCcw className="w-4 h-4" />
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={downloadSTL}
            className="h-8 px-3"
          >
            <Download className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="flex-1 relative">
        <Canvas camera={{ position: [0, 0, 50], fov: 50 }}>
          <PerspectiveCamera ref={cameraRef} makeDefault position={[0, 0, 50]} />
          <OrbitControls makeDefault />
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={0.8} />

          <mesh>
            <boxGeometry args={[10, 10, 10]} />
            <meshStandardMaterial
              color="#3b82f6"
              wireframe={wireframe}
              emissive={wireframe ? '#1e40af' : '#000000'}
            />
          </mesh>

          <gridHelper args={[100, 10]} />
        </Canvas>
      </div>
    </div>
  );
}

function geometryToSTL(geometry: any): string {
  const positions = geometry.attributes.position.array;
  const indices = geometry.index ? geometry.index.array : null;

  let stlString = 'solid model\n';

  if (indices) {
    for (let i = 0; i < indices.length; i += 3) {
      const i1 = indices[i] * 3;
      const i2 = indices[i + 1] * 3;
      const i3 = indices[i + 2] * 3;

      const v1 = [positions[i1], positions[i1 + 1], positions[i1 + 2]];
      const v2 = [positions[i2], positions[i2 + 1], positions[i2 + 2]];
      const v3 = [positions[i3], positions[i3 + 1], positions[i3 + 2]];

      const normal = computeNormal(v1, v2, v3);

      stlString += `  facet normal ${normal[0]} ${normal[1]} ${normal[2]}\n`;
      stlString += '    outer loop\n';
      stlString += `      vertex ${v1[0]} ${v1[1]} ${v1[2]}\n`;
      stlString += `      vertex ${v2[0]} ${v2[1]} ${v2[2]}\n`;
      stlString += `      vertex ${v3[0]} ${v3[1]} ${v3[2]}\n`;
      stlString += '    endloop\n';
      stlString += '  endfacet\n';
    }
  }

  stlString += 'endsolid model';
  return stlString;
}

function computeNormal(v1: number[], v2: number[], v3: number[]): number[] {
  const edge1 = [v2[0] - v1[0], v2[1] - v1[1], v2[2] - v1[2]];
  const edge2 = [v3[0] - v1[0], v3[1] - v1[1], v3[2] - v1[2]];

  const normal = [
    edge1[1] * edge2[2] - edge1[2] * edge2[1],
    edge1[2] * edge2[0] - edge1[0] * edge2[2],
    edge1[0] * edge2[1] - edge1[1] * edge2[0],
  ];

  const length = Math.sqrt(
    normal[0] * normal[0] +
      normal[1] * normal[1] +
      normal[2] * normal[2]
  );

  return [normal[0] / length, normal[1] / length, normal[2] / length];
}
