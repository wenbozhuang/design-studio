import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface ApiSettings {
  apiBase: string;
  apiKey: string;
  visionModel: string;
  textModel: string;
}

interface ApiSettingsState extends ApiSettings {
  setApiBase: (v: string) => void;
  setApiKey: (v: string) => void;
  setVisionModel: (v: string) => void;
  setTextModel: (v: string) => void;
  isConfigured: () => boolean;
}

export const useApiSettingsStore = create<ApiSettingsState>()(
  persist(
    (set, get) => ({
      apiBase: 'https://dashscope.aliyuncs.com/compatible-mode/v1',
      apiKey: '',
      visionModel: 'qwen-vl-max',
      textModel: 'qwen-max',

      setApiBase: (apiBase) => set({ apiBase }),
      setApiKey: (apiKey) => set({ apiKey }),
      setVisionModel: (visionModel) => set({ visionModel }),
      setTextModel: (textModel) => set({ textModel }),
      isConfigured: () => {
        const s = get();
        return s.apiBase.length > 0 && s.apiKey.length > 0;
      },
    }),
    { name: 'design-studio-api-settings' }
  )
);