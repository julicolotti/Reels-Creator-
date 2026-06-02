
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import { GenerateVideoParams, VideoFile } from '../types';

// Check if the server has an API key configured
export const checkServerConfig = async (): Promise<boolean> => {
  try {
    const res = await fetch('/api/config');
    const data = await res.json();
    return !!data.hasServerKey;
  } catch (e) {
    return false;
  }
};

const getHeaders = (): Record<string, string> => {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  try {
    const settingsStr = localStorage.getItem('cameoStudioSettings');
    if (settingsStr) {
      const s = JSON.parse(settingsStr);
      if (s.apiKey && s.apiKey.trim() !== '') {
        headers['x-api-key'] = s.apiKey.trim();
      }
    }
  } catch (e) {}
  return headers;
};

export const generateScript = async (topic: string): Promise<string> => {
  let brandContext = "";
  try {
    const settingsStr = localStorage.getItem('cameoStudioSettings');
    if (settingsStr) {
      const s = JSON.parse(settingsStr);
      if (s.niche) brandContext += `User Niche: ${s.niche}. `;
      if (s.tone) brandContext += `Tone of Voice: ${s.tone}. `;
      if (s.visualStyle) brandContext += `Visual Style: ${s.visualStyle}. `;
    }
  } catch (e) {}

  const res = await fetch('/api/generate-script', {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({ topic, brandContext })
  });
  
  const data = await res.json();
  if (data.error) throw new Error(data.error);
  return data.text || "Could not generate script.";
};

export const analyzeVideo = async (videoFile: VideoFile): Promise<string> => {
  const res = await fetch('/api/analyze', {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({ videoBase64: videoFile.base64, mimeType: videoFile.file.type })
  });
  const data = await res.json();
  if (data.error) throw new Error(data.error);
  return data.text || "Could not analyze video.";
};

export const transcribeAudio = async (audioBlob: Blob): Promise<string> => {
  const base64 = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
    reader.onerror = reject;
    reader.readAsDataURL(audioBlob);
  });

  const res = await fetch('/api/transcribe', {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({ audioBase64: base64, mimeType: audioBlob.type })
  });
  
  const data = await res.json();
  if (data.error) throw new Error(data.error);
  return data.text || "";
};

export const generateCoverImage = async (prompt: string): Promise<string> => {
  const res = await fetch('/api/generate-cover', {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({ prompt })
  });
  const data = await res.json();
  if (data.error) throw new Error(data.error);
  return data.image;
};

export const generateVideo = async (
  params: GenerateVideoParams,
): Promise<{url: string; blob: Blob}> => {
  // Prep params for JSON (handle File objects)
  const serializableParams = {
    ...params,
    startFrame: params.startFrame ? { base64: params.startFrame.base64, fileType: params.startFrame.file.type } : null,
    endFrame: params.endFrame ? { base64: params.endFrame.base64, fileType: params.endFrame.file.type } : null,
    styleImage: params.styleImage ? { base64: params.styleImage.base64, fileType: params.styleImage.file.type } : null,
    referenceImages: params.referenceImages?.map(img => ({ base64: img.base64, fileType: img.file.type })) || []
  };

  const res = await fetch('/api/generate-video', {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({ params: serializableParams })
  });

  const data = await res.json();
  if (data.error) throw new Error(data.error);

  const byteCharacters = atob(data.videoBase64);
  const byteNumbers = new Array(byteCharacters.length);
  for (let i = 0; i < byteCharacters.length; i++) {
    byteNumbers[i] = byteCharacters.charCodeAt(i);
  }
  const byteArray = new Uint8Array(byteNumbers);
  const videoBlob = new Blob([byteArray], { type: data.mimeType });
  const videoUrl = URL.createObjectURL(videoBlob);

  return { url: videoUrl, blob: videoBlob };
};
