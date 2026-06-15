'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';

interface AdvancedOptions {
  tolerance: string;
  fillet: boolean;
  filletRadius: string;
  symmetry: boolean;
}

interface AdvancedOptionsProps {
  options: AdvancedOptions;
  onChange: (options: AdvancedOptions) => void;
}

export function AdvancedOptions({ options, onChange }: AdvancedOptionsProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleChange = (key: keyof AdvancedOptions, value: any) => {
    onChange({ ...options, [key]: value });
  };

  return (
    <div className="border border-gray-800 rounded-lg overflow-hidden bg-gray-950">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-900 transition-colors"
      >
        <span className="text-sm font-medium text-gray-300">Advanced Options</span>
        <ChevronDown
          className={`w-4 h-4 text-gray-400 transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div className="border-t border-gray-800 p-4 space-y-4">
          <div className="space-y-1.5">
            <Label className="text-xs text-gray-400">Tolerance (mm)</Label>
            <Input
              placeholder="e.g., 0.1"
              type="number"
              step="0.01"
              value={options.tolerance}
              onChange={(e) => handleChange('tolerance', e.target.value)}
              className="h-8 text-xs bg-gray-900 border-gray-700"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Checkbox
                id="fillet"
                checked={options.fillet}
                onCheckedChange={(checked) =>
                  handleChange('fillet', checked)
                }
              />
              <Label htmlFor="fillet" className="text-sm text-gray-300">
                Apply Fillets
              </Label>
            </div>
            {options.fillet && (
              <Input
                placeholder="Radius (mm)"
                type="number"
                step="0.1"
                value={options.filletRadius}
                onChange={(e) => handleChange('filletRadius', e.target.value)}
                className="h-8 text-xs bg-gray-900 border-gray-700 ml-6"
              />
            )}
          </div>

          <div className="flex items-center gap-2">
            <Checkbox
              id="symmetry"
              checked={options.symmetry}
              onCheckedChange={(checked) => handleChange('symmetry', checked)}
            />
            <Label htmlFor="symmetry" className="text-sm text-gray-300">
              Force Symmetry
            </Label>
          </div>
        </div>
      )}
    </div>
  );
}
