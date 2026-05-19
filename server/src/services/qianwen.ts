interface ApiConfig {
  apiBase: string;
  apiKey: string;
  visionModel: string;
  textModel: string;
}

export async function visionAnalysis(imageBase64: string, prompt: string, config: ApiConfig): Promise<string> {
  const body = {
    model: config.visionModel,
    messages: [
      {
        role: 'user',
        content: [
          { type: 'image_url', image_url: { url: imageBase64 } },
          { type: 'text', text: prompt },
        ],
      },
    ],
  };

  const res = await fetch(`${config.apiBase}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${config.apiKey}`,
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`API 错误 (${res.status}): ${err}`);
  }

  const json = await res.json() as any;
  return json.choices[0].message.content;
}

export async function textGeneration(systemPrompt: string, userPrompt: string, config: ApiConfig): Promise<string> {
  const body = {
    model: config.textModel,
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt },
    ],
  };

  const res = await fetch(`${config.apiBase}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${config.apiKey}`,
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`API 错误 (${res.status}): ${err}`);
  }

  const json = await res.json() as any;
  return json.choices[0].message.content;
}
