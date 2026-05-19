export interface PipelineState {
  image: string | null;
  description: string;
  code: string;
  viewMode: 'image' | 'preview';
  loading: {
    analyzing: boolean;
    generatingCode: boolean;
    reversing: boolean;
  };

  setImage: (image: string | null) => void;
  setDescription: (description: string) => void;
  setCode: (code: string) => void;
  setViewMode: (mode: 'image' | 'preview') => void;
  setLoading: (key: keyof PipelineState['loading'], value: boolean) => void;
  reset: () => void;
}