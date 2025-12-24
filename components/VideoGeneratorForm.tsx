'use client';

import { useState, useEffect } from 'react';

interface VideoGeneratorFormProps {
  onVideoGenerated: (videoUrl: string) => void;
  onGenerationStart: () => void;
  isGenerating: boolean;
}

export default function VideoGeneratorForm({
  onVideoGenerated,
  onGenerationStart,
  isGenerating
}: VideoGeneratorFormProps) {
  const [model, setModel] = useState<'standard' | 'pro'>('standard');
  const [duration, setDuration] = useState<number>(10);
  const [prompt, setPrompt] = useState('');
  const [negativePrompt, setNegativePrompt] = useState('');
  const [jsonMode, setJsonMode] = useState(false);
  const [customJson, setCustomJson] = useState('');
  const [error, setError] = useState<string | null>(null);

  // Auto-generate JSON when UI inputs change
  useEffect(() => {
    if (jsonMode) {
      const payload = {
        model: model === 'pro' ? 'sora-2-pro' : 'sora-2-standard',
        prompt: prompt,
        duration: duration,
        ...(negativePrompt && { negative_prompt: negativePrompt }),
      };
      setCustomJson(JSON.stringify(payload, null, 2));
    }
  }, [model, duration, prompt, negativePrompt, jsonMode]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!duration) {
      setError('Please select a video duration');
      return;
    }

    if (!prompt && !jsonMode) {
      setError('Please enter a prompt');
      return;
    }

    onGenerationStart();

    try {
      const response = await fetch('/api/generate-video', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model,
          duration,
          prompt,
          negativePrompt,
          jsonMode,
          customJson,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate video');
      }

      onVideoGenerated(data.videoUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      onVideoGenerated('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium mb-3">Model Selection</label>
        <div className="flex gap-4">
          <button
            type="button"
            onClick={() => setModel('standard')}
            className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all ${
              model === 'standard'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/50'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            <div className="text-sm">Sora 2 Standard</div>
            <div className="text-xs opacity-75">Optimized for Speed</div>
          </button>
          <button
            type="button"
            onClick={() => setModel('pro')}
            className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all ${
              model === 'pro'
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/50'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            <div className="text-sm">Sora 2 Pro</div>
            <div className="text-xs opacity-75">Optimized for Quality</div>
          </button>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-3">
          Video Duration <span className="text-red-400">*</span>
        </label>
        <div className="flex gap-3">
          {[10, 15, 25].map((dur) => (
            <button
              key={dur}
              type="button"
              onClick={() => setDuration(dur)}
              className={`flex-1 py-3 rounded-lg font-medium transition-all ${
                duration === dur
                  ? 'bg-green-600 text-white shadow-lg shadow-green-500/50'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              {dur}s
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between bg-gray-700/50 p-4 rounded-lg">
        <div>
          <label className="text-sm font-medium">Developer Mode (JSON)</label>
          <p className="text-xs text-gray-400 mt-1">Edit raw API payload</p>
        </div>
        <button
          type="button"
          onClick={() => setJsonMode(!jsonMode)}
          className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
            jsonMode ? 'bg-blue-600' : 'bg-gray-600'
          }`}
        >
          <span
            className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
              jsonMode ? 'translate-x-7' : 'translate-x-1'
            }`}
          />
        </button>
      </div>

      {!jsonMode ? (
        <>
          <div>
            <label className="block text-sm font-medium mb-2">
              Video Prompt <span className="text-red-400">*</span>
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe the video you want to generate..."
              className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none text-white placeholder-gray-400"
              rows={4}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Negative Prompt (Optional)
            </label>
            <textarea
              value={negativePrompt}
              onChange={(e) => setNegativePrompt(e.target.value)}
              placeholder="What should NOT appear in the video..."
              className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none text-white placeholder-gray-400"
              rows={2}
            />
          </div>
        </>
      ) : (
        <div>
          <label className="block text-sm font-medium mb-2">
            Custom JSON Payload
          </label>
          <textarea
            value={customJson}
            onChange={(e) => setCustomJson(e.target.value)}
            className="w-full px-4 py-3 bg-gray-900 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none font-mono text-sm text-white"
            rows={12}
          />
        </div>
      )}

      {error && (
        <div className="bg-red-900/50 border border-red-700 text-red-200 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={isGenerating}
        className={`w-full py-4 rounded-lg font-semibold text-lg transition-all ${
          isGenerating
            ? 'bg-gray-600 cursor-not-allowed'
            : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl'
        }`}
      >
        {isGenerating ? 'Generating Video...' : 'Generate Video'}
      </button>
    </form>
  );
}
