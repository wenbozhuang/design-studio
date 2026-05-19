import { create } from 'zustand';
import type { PipelineState } from '../types';

const initialState = {
  image: null,
  description: '',
  code: '',
  viewMode: 'image' as const,
  loading: {
    analyzing: false,
    generatingCode: false,
    reversing: false,
  },
};

export const usePipelineStore = create<PipelineState>((set) => ({
  ...initialState,

  setImage: (image) => set({ image, viewMode: 'image' }),
  setDescription: (description) => set({ description }),
  setCode: (code) => set({ code, viewMode: 'preview' }),
  setViewMode: (viewMode) => set({ viewMode }),
  setLoading: (key, value) =>
    set((state) => ({ loading: { ...state.loading, [key]: value } })),
  reset: () => set(initialState),
}));