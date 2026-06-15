import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 3000));

    // Mock response with sample CadQuery code
    const mockCode = `from cadquery import Cq
from cadquery.selectors import *

# Design parameters
size = ${body.constraints.maxSize || 100}
material = "${body.constraints.material || 'Aluminum'}"
load = ${body.constraints.loadRequirement || 1000}

# Create base part
part = (
    Cq.Workplane("XY")
    .box(size, size, size / 2)
    .edges("|Z")
    .fillet(${body.advancedOptions.filletRadius || 2})
)

# Apply constraints
part = part.solve()

# Export
part.save("model.step")`;

    return NextResponse.json({
      success: true,
      stlData: generateSampleSTL(),
      code: mockCode,
      message: 'Design generated successfully',
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to generate design' },
      { status: 500 }
    );
  }
}

function generateSampleSTL(): string {
  // Generate a simple box STL
  const vertices = [
    // Front face
    [-5, -5, -5],
    [5, -5, -5],
    [5, 5, -5],
    [-5, 5, -5],
    // Back face
    [-5, -5, 5],
    [5, -5, 5],
    [5, 5, 5],
    [-5, 5, 5],
  ];

  const faces = [
    [0, 1, 2],
    [0, 2, 3],
    [4, 6, 5],
    [4, 7, 6],
    [0, 4, 5],
    [0, 5, 1],
    [2, 6, 7],
    [2, 7, 3],
    [0, 3, 7],
    [0, 7, 4],
    [1, 5, 6],
    [1, 6, 2],
  ];

  let stl = 'solid box\n';

  faces.forEach((face) => {
    const v1 = vertices[face[0]];
    const v2 = vertices[face[1]];
    const v3 = vertices[face[2]];

    // Calculate normal
    const e1 = [v2[0] - v1[0], v2[1] - v1[1], v2[2] - v1[2]];
    const e2 = [v3[0] - v1[0], v3[1] - v1[1], v3[2] - v1[2]];

    const normal = [
      e1[1] * e2[2] - e1[2] * e2[1],
      e1[2] * e2[0] - e1[0] * e2[2],
      e1[0] * e2[1] - e1[1] * e2[0],
    ];

    const len = Math.sqrt(
      normal[0] * normal[0] +
        normal[1] * normal[1] +
        normal[2] * normal[2]
    );
    const normNormal = [normal[0] / len, normal[1] / len, normal[2] / len];

    stl += `  facet normal ${normNormal[0]} ${normNormal[1]} ${normNormal[2]}\n`;
    stl += '    outer loop\n';
    stl += `      vertex ${v1[0]} ${v1[1]} ${v1[2]}\n`;
    stl += `      vertex ${v2[0]} ${v2[1]} ${v2[2]}\n`;
    stl += `      vertex ${v3[0]} ${v3[1]} ${v3[2]}\n`;
    stl += '    endloop\n';
    stl += '  endfacet\n';
  });

  stl += 'endsolid box';
  return stl;
}
