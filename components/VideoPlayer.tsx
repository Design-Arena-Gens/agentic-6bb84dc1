'use client';

interface VideoPlayerProps {
  videoUrl: string | null;
  isGenerating: boolean;
}

export default function VideoPlayer({ videoUrl, isGenerating }: VideoPlayerProps) {
  return (
    <div className="h-full flex flex-col">
      <h2 className="text-2xl font-semibold mb-4">Video Preview</h2>

      <div className="flex-1 flex items-center justify-center bg-gray-900 rounded-lg border-2 border-gray-700 min-h-[400px]">
        {isGenerating ? (
          <div className="text-center">
            <div className="relative w-24 h-24 mx-auto mb-4">
              <div className="absolute inset-0 border-4 border-blue-500/30 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-blue-500 rounded-full border-t-transparent animate-spin"></div>
            </div>
            <p className="text-gray-400 text-lg font-medium">Generating your video...</p>
            <p className="text-gray-500 text-sm mt-2">This may take a few moments</p>

            <div className="mt-6 w-64 mx-auto bg-gray-800 rounded-full h-2 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500 animate-progress"></div>
            </div>
          </div>
        ) : videoUrl ? (
          <div className="w-full h-full flex flex-col">
            <video
              src={videoUrl}
              controls
              className="w-full h-full rounded-lg"
              autoPlay
            >
              Your browser does not support the video tag.
            </video>
            <div className="mt-4 flex gap-3">
              <a
                href={videoUrl}
                download
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors text-center"
              >
                Download Video
              </a>
              <button
                onClick={() => navigator.clipboard.writeText(videoUrl)}
                className="flex-1 bg-gray-700 hover:bg-gray-600 text-white font-medium py-3 px-4 rounded-lg transition-colors"
              >
                Copy URL
              </button>
            </div>
          </div>
        ) : (
          <div className="text-center text-gray-500">
            <svg
              className="w-24 h-24 mx-auto mb-4 opacity-50"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
              />
            </svg>
            <p className="text-lg font-medium">No video generated yet</p>
            <p className="text-sm mt-2">Fill in the form and click Generate Video</p>
          </div>
        )}
      </div>
    </div>
  );
}
