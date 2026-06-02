
import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, VideoGenerationReferenceType } from '@google/genai';
import cors from 'cors';
import fs from 'fs';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json({ limit: '50mb' }));

  const getApiKey = (req?: express.Request) => {
    let apiKey = req?.headers['x-api-key'] as string;
    if (!apiKey || apiKey.trim() === '') {
      apiKey = process.env.GEMINI_API_KEY || '';
    }
    return apiKey;
  };

  const getAi = (req?: express.Request) => {
    const apiKey = getApiKey(req);
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY environment variable is not set on the server.');
    }
    return new GoogleGenAI({ apiKey });
  };

  // API to check if server is configured
  app.get('/api/config', (req, res) => {
    res.json({
      hasServerKey: !!process.env.GEMINI_API_KEY
    });
  });

  app.post('/api/generate-script', async (req, res) => {
    try {
      const { topic, brandContext } = req.body;
      const ai = getAi(req);
      const response = await ai.models.generateContent({
        model: 'gemini-flash-lite-latest',
        contents: `You are a high-performance content strategist. 
        ${brandContext || ''}
        Write a viral 30-second Instagram Reel/TikTok script about: "${topic}".
        
        Structure the response exactly like this:
        **HOOK (0-3s)**: [Visual & Audio hook]
        **BODY (3-25s)**: [Key value/story]
        **CTA (25-30s)**: [Call to action]
        **CAPTION**: [Suggested caption with hashtags]
        
        Keep it punchy, high-energy, and strictly optimized for retention.`,
      });
      res.json({ text: response.text });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post('/api/generate-cover', async (req, res) => {
    try {
      const { prompt } = req.body;
      const ai = getAi(req);
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [{ text: prompt + ", high quality, youtube thumbnail style, vibrant, 4k, no text" }]
        }
      });

      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          return res.json({ image: `data:image/png;base64,${part.inlineData.data}` });
        }
      }
      throw new Error("No image generated");
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post('/api/generate-video', async (req, res) => {
    try {
      const { params } = req.body;
      const ai = getAi(req);

      const generateVideoPayload: any = {
        model: params.model,
        prompt: params.prompt,
        config: {
          numberOfVideos: 1,
          aspectRatio: params.aspectRatio,
          resolution: params.resolution,
        },
      };

      if (params.mode === 'Frames to Video') {
        if (params.startFrame) {
          generateVideoPayload.image = {
            imageBytes: params.startFrame.base64,
            mimeType: params.startFrame.fileType,
          };
        }
        const finalEndFrame = params.isLooping ? params.startFrame : params.endFrame;
        if (finalEndFrame) {
          generateVideoPayload.config.lastFrame = {
            imageBytes: finalEndFrame.base64,
            mimeType: finalEndFrame.fileType,
          };
        }
      } else if (params.mode === 'References to Video') {
        const referenceImagesPayload: any[] = [];
        if (params.referenceImages) {
          for (const img of params.referenceImages) {
            referenceImagesPayload.push({
              image: {
                imageBytes: img.base64,
                mimeType: img.fileType,
              },
              referenceType: VideoGenerationReferenceType.ASSET,
            });
          }
        }
        if (params.styleImage) {
          referenceImagesPayload.push({
            image: {
              imageBytes: params.styleImage.base64,
              mimeType: params.styleImage.fileType,
            },
            referenceType: VideoGenerationReferenceType.STYLE,
          });
        }
        if (referenceImagesPayload.length > 0) {
          generateVideoPayload.config.referenceImages = referenceImagesPayload;
        }
      }

      let operation = await ai.models.generateVideos(generateVideoPayload);
      
      // We'll poll on the server and send the final URL
      // (Simple polling for now, in a real app we might use SSE or polling from client)
      while (!operation.done) {
        await new Promise((resolve) => setTimeout(resolve, 5000));
        operation = await ai.operations.getVideosOperation({ operation: operation });
      }

      if (operation.error) {
        throw new Error((operation.error as any).message || 'Video generation failed.');
      }

      const videos = operation.response?.generatedVideos;
      if (!videos || videos.length === 0) {
        throw new Error('No videos were generated.');
      }

      const videoUri = videos[0]?.video?.uri;
      if (!videoUri) throw new Error('Video URI missing');

      // Fetch the video data on server and send as base64 or proxy it
      // Proxying is better to keep the key hidden
      const fetchUrl = decodeURIComponent(videoUri);
      const videoRes = await fetch(fetchUrl, {
        headers: { 'x-goog-api-key': getApiKey(req) }
      });
      
      const arrayBuffer = await videoRes.arrayBuffer();
      const base64 = Buffer.from(arrayBuffer).toString('base64');
      
      res.json({ 
        videoBase64: base64,
        mimeType: videoRes.headers.get('content-type') || 'video/mp4'
      });

    } catch (error: any) {
      console.error("Video error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.post('/api/transcribe', async (req, res) => {
      try {
          const { audioBase64, mimeType } = req.body;
          const ai = getAi(req);
          const response = await ai.models.generateContent({
              model: 'gemini-3-flash-preview',
              contents: {
                  parts: [
                      { inlineData: { mimeType: mimeType || 'audio/webm', data: audioBase64 } },
                      { text: "Transcribe the spoken audio exactly. Do not add any commentary." }
                  ]
              }
          });
          res.json({ text: response.text });
      } catch (error: any) {
          res.status(500).json({ error: error.message });
      }
  });

  app.post('/api/analyze', async (req, res) => {
    try {
      const { videoBase64, mimeType } = req.body;
      const ai = getAi(req);
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: {
          parts: [
            { inlineData: { mimeType: mimeType, data: videoBase64 } },
            { text: "Analyze this viral video. Breakdown its format, visual style, psychological hooks, and retention mechanics. Provide a timestamped breakdown of key moments. Output in Markdown." }
          ]
        }
      });
      res.json({ text: response.text });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
