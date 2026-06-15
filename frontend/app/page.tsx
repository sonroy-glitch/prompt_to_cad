'use client';

import { useState } from 'react';
import { Sparkles, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import dynamic from 'next/dynamic';
import { ConstraintGrid } from '@/components/constraint-grid';
import { AdvancedOptions } from '@/components/advanced-options';
import { CodeViewer } from '@/components/code-viewer';

// Dynamic import for 3D viewer to avoid SSR issues
const STLViewer = dynamic(() =>
  import('@/components/stl-viewer').then((mod) => ({ default: mod.STLViewer })),
  { ssr: false }
);

interface Constraints {
  manufacturingProcess: string;
  material: string;
  maxSize: string;
  loadRequirement: string;
}

interface AdvancedOptionsType {
  tolerance: string;
  fillet: boolean;
  filletRadius: string;
  symmetry: boolean;
}

export default function Home() {
  const [prompt, setPrompt] = useState('');
  const [constraints, setConstraints] = useState<Constraints>({
    manufacturingProcess: '',
    material: '',
    maxSize: '',
    loadRequirement: '',
  });
  const [advancedOptions, setAdvancedOptions] = useState<AdvancedOptionsType>({
    tolerance: '0.1',
    fillet: false,
    filletRadius: '2',
    symmetry: false,
  });
  const [loading, setLoading] = useState(false);
  const [generatedCode, setGeneratedCode] = useState('');

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast.error('Please describe your design');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt,
          constraints,
          advancedOptions,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setGeneratedCode(data.code);
        toast.success('Design generated successfully!');
      } else {
        toast.error(data.error || 'Failed to generate design');
      }
    } catch (error) {
      toast.error('An error occurred');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-black">
      {/* Left Panel - Input & Controls */}
      <div className="w-2/5 min-w-80 bg-slate-950 border-r border-gray-800 flex flex-col overflow-hidden">
        <div className="p-6 border-b border-gray-800">
          <h1 className="text-2xl font-bold text-white mb-1">CAD Design</h1>
          <p className="text-sm text-gray-400">
            Describe your part and set constraints
          </p>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300">
              Design Description
            </label>
            <Textarea
              placeholder="Describe the part you want to design... e.g., 'Rectangular bracket with mounting holes'"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="min-h-24 resize-none bg-gray-900 border-gray-700 text-white placeholder-gray-500 focus:border-blue-500"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300">
              Design Constraints
            </label>
            <ConstraintGrid constraints={constraints} onChange={setConstraints} />
          </div>

          <AdvancedOptions
            options={advancedOptions}
            onChange={setAdvancedOptions}
          />

          <CodeViewer code={generatedCode} />
        </div>

        <div className="p-6 border-t border-gray-800 space-y-3">
          <Button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white h-10 font-medium"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 mr-2" />
                Generate Design
              </>
            )}
          </Button>
          <p className="text-xs text-gray-500 text-center">
            Takes 3-5 seconds to generate
          </p>
        </div>
      </div>

      {/* Right Panel - 3D Viewer */}
      <div className="flex-1 bg-black">
        <STLViewer />
      </div>
    </div>
  );
}
