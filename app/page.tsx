'use client';

import { useState } from 'react';
import VideoGeneratorForm from '@/components/VideoGeneratorForm';
import VideoPlayer from '@/components/VideoPlayer';

export default function Home() {
  const [generatedVideo, setGeneratedVideo] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleVideoGenerated = (videoUrl: string) => {
    setGeneratedVideo(videoUrl);
    setIsGenerating(false);
  };

  const handleGenerationStart = () => {
    setIsGenerating(true);
    setGeneratedVideo(null);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
            Sora 2 Video Generator
          </h1>
          <p className="text-gray-400 text-lg">
            Generate high-quality videos with AI using Sora 2
          </p>
        </header>

        <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-2xl border border-gray-700 p-6">
            <VideoGeneratorForm
              onVideoGenerated={handleVideoGenerated}
              onGenerationStart={handleGenerationStart}
              isGenerating={isGenerating}
            />
          </div>

          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-2xl border border-gray-700 p-6">
            <VideoPlayer videoUrl={generatedVideo} isGenerating={isGenerating} />
          </div>
        </div>

        <footer className="text-center mt-12 text-gray-500 text-sm">
          <p>Powered by Sora 2 API • Built with Next.js & Tailwind CSS</p>
        </footer>
      </div>
    </main>
  );
}
