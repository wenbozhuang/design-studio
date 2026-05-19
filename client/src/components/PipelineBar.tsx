import { useCallback, useRef } from 'react';
import { usePipelineStore } from '../stores/pipelineStore';
import { analyzeImage, generateCode, reverseAnalyze } from '../services/api';
import ApiSettings from './ApiSettings';

export default function PipelineBar() {
  const store = usePipelineStore();
  const { image, description, code, setDescription, setCode, loading, setLoading } = store;
  const fileInputRef = useRef<HTMLInputElement>(null);
  const handleUpload = useCallback(
    (file: File) => {
      const reader = new FileReader();
      reader.onload = () => store.setImage(reader.result as string);
      reader.readAsDataURL(file);
    },
    [store]
  );

  const handleAnalyze = useCallback(async () => {
    if (!image) return;
    setLoading('analyzing', true);
    try {
      const desc = await analyzeImage(image);
      setDescription(desc);
    } catch (e: any) {
      alert('分析失败: ' + e.message);
    } finally {
      setLoading('analyzing', false);
    }
  }, [image, setDescription, setLoading]);

  const handleGenerateCode = useCallback(async () => {
    if (!description) return;
    setLoading('generatingCode', true);
    try {
      const html = await generateCode(description);
      setCode(html);
    } catch (e: any) {
      alert('代码生成失败: ' + e.message);
    } finally {
      setLoading('generatingCode', false);
    }
  }, [description, setCode, setLoading]);

  const handleReverse = useCallback(async () => {
    if (!code) return;

    // Render code in a temporary window to capture screenshot
    const w = window.open('', '_blank', 'width=800,height=600');
    if (!w) {
      alert('请允许弹窗以进行截图');
      return;
    }

    setLoading('reversing', true);
    try {
      w.document.write(code);
      w.document.close();

      // Wait for render
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const { default: html2canvas } = await import('html2canvas');
      const canvas = await html2canvas(w.document.body, {
        backgroundColor: '#ffffff',
        scale: 1,
        width: 800,
        height: 600,
        windowWidth: 800,
        windowHeight: 600,
      });

      w.close();

      const screenshot = canvas.toDataURL('image/png');
      const desc = await reverseAnalyze(screenshot);
      setDescription(desc);
    } catch (e: any) {
      alert('逆向分析失败: ' + e.message);
    } finally {
      setLoading('reversing', false);
    }
  }, [code, setDescription, setLoading]);

  return (
    <>
      <div className="flex items-center gap-2 px-4 py-3 bg-gray-900 border-b border-gray-800 shrink-0">
        <span className="text-sm font-bold text-blue-400 mr-2">Design Studio</span>

        <div className="h-5 w-px bg-gray-700 mx-1" />

        <button
          className="px-3 py-1.5 text-xs bg-gray-800 text-gray-300 rounded-md hover:bg-gray-700 transition-colors"
          onClick={() => fileInputRef.current?.click()}
        >
          📁 上传图片
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleUpload(file);
          }}
        />

        <div className="h-5 w-px bg-gray-700 mx-1" />

        <button
          className="px-3 py-1.5 text-xs bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          disabled={!image || loading.analyzing}
          onClick={handleAnalyze}
        >
          {loading.analyzing ? '⏳ 分析中...' : '→ 分析→文字'}
        </button>

        <button
          className="px-3 py-1.5 text-xs bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          disabled={!description || loading.generatingCode}
          onClick={handleGenerateCode}
        >
          {loading.generatingCode ? '⏳ 生成中...' : '→ 文字→代码'}
        </button>

        <button
          className="px-3 py-1.5 text-xs bg-purple-600 text-white rounded-md hover:bg-purple-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          disabled={!code || loading.reversing}
          onClick={handleReverse}
        >
          {loading.reversing ? '⏳ 逆向中...' : '← 代码→文字'}
        </button>

        <div className="flex-1" />

        <ApiSettings />
      </div>
    </>
  );
}