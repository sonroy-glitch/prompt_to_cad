'use client';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface Constraints {
  manufacturingProcess: string;
  material: string;
  maxSize: string;
  loadRequirement: string;
}

interface ConstraintGridProps {
  constraints: Constraints;
  onChange: (constraints: Constraints) => void;
}

export function ConstraintGrid({ constraints, onChange }: ConstraintGridProps) {
  const handleChange = (key: keyof Constraints, value: string) => {
    onChange({ ...constraints, [key]: value });
  };

  return (
    <div className="grid grid-cols-2 gap-3">
      <div className="space-y-1.5">
        <Label className="text-xs text-gray-400">Manufacturing</Label>
        <Input
          placeholder="e.g., CNC, 3D Print"
          value={constraints.manufacturingProcess}
          onChange={(e) =>
            handleChange('manufacturingProcess', e.target.value)
          }
          className="h-8 text-xs bg-gray-900 border-gray-700"
        />
      </div>
      <div className="space-y-1.5">
        <Label className="text-xs text-gray-400">Material</Label>
        <Input
          placeholder="e.g., Aluminum, Steel"
          value={constraints.material}
          onChange={(e) => handleChange('material', e.target.value)}
          className="h-8 text-xs bg-gray-900 border-gray-700"
        />
      </div>
      <div className="space-y-1.5">
        <Label className="text-xs text-gray-400">Max Size (mm)</Label>
        <Input
          placeholder="e.g., 100"
          type="number"
          value={constraints.maxSize}
          onChange={(e) => handleChange('maxSize', e.target.value)}
          className="h-8 text-xs bg-gray-900 border-gray-700"
        />
      </div>
      <div className="space-y-1.5">
        <Label className="text-xs text-gray-400">Load (N)</Label>
        <Input
          placeholder="e.g., 1000"
          type="number"
          value={constraints.loadRequirement}
          onChange={(e) => handleChange('loadRequirement', e.target.value)}
          className="h-8 text-xs bg-gray-900 border-gray-700"
        />
      </div>
    </div>
  );
}


