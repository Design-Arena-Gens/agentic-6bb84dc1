import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { model, duration, prompt, negativePrompt, jsonMode, customJson } = body;

    // Validation
    if (!duration || ![10, 15, 25].includes(duration)) {
      return NextResponse.json(
        { error: 'Duration must be 10, 15, or 25 seconds' },
        { status: 400 }
      );
    }

    if (!prompt && !jsonMode) {
      return NextResponse.json(
        { error: 'Prompt is required' },
        { status: 400 }
      );
    }

    // Build the API payload
    let payload: any;

    if (jsonMode && customJson) {
      // Use custom JSON from developer mode
      try {
        payload = typeof customJson === 'string' ? JSON.parse(customJson) : customJson;
      } catch (e) {
        return NextResponse.json(
          { error: 'Invalid JSON format' },
          { status: 400 }
        );
      }
    } else {
      // Build payload from UI inputs
      payload = {
        model: model === 'pro' ? 'sora-2-pro' : 'sora-2-standard',
        prompt: prompt,
        duration: duration,
        ...(negativePrompt && { negative_prompt: negativePrompt }),
      };
    }

    // Call Sora API (placeholder - replace with actual API endpoint)
    // In production, use environment variable for API key
    const apiKey = process.env.SORA_API_KEY || 'your-api-key-here';

    const soraResponse = await fetch('https://api.openai.com/v1/sora/generations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify(payload),
    });

    if (!soraResponse.ok) {
      const errorData = await soraResponse.json().catch(() => ({}));
      return NextResponse.json(
        {
          error: 'Failed to generate video',
          details: errorData
        },
        { status: soraResponse.status }
      );
    }

    const data = await soraResponse.json();

    return NextResponse.json({
      success: true,
      videoUrl: data.video_url || data.url,
      data: data,
    });

  } catch (error) {
    console.error('Video generation error:', error);
    return NextResponse.json(
      {
        error: 'Internal server error',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
