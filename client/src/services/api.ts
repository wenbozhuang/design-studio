import { useApiSettingsStore } from '../stores/apiSettingsStore';

function getApiHeaders(): Record<string, string> {
  const { apiBase, apiKey, visionModel, textModel } = useApiSettingsStore.getState();
  return {
    'Content-Type': 'application/json',
    'x-api-base': apiBase,
    'x-api-key': apiKey,
    'x-vision-model': visionModel,
    'x-text-model': textModel,
  };
}

export async function analyzeImage(image: string): Promise<string> {
  const res = await fetch('/api/vision', {
    method: 'POST',
    headers: getApiHeaders(),
    body: JSON.stringify({ image }),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || '分析失败');
  }
  const data = await res.json();
  return data.description;
}

export async function generateCode(description: string): Promise<string> {
  const res = await fetch('/api/generate-code', {
    method: 'POST',
    headers: getApiHeaders(),
    body: JSON.stringify({ description }),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || '代码生成失败');
  }
  const data = await res.json();
  return data.code;
}

export async function reverseAnalyze(image: string): Promise<string> {
  const res = await fetch('/api/reverse', {
    method: 'POST',
    headers: getApiHeaders(),
    body: JSON.stringify({ image }),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || '逆向分析失败');
  }
  const data = await res.json();
  return data.description;
}