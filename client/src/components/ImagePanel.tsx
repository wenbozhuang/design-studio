import { useRef, useCallback } from 'react';
import { usePipelineStore } from '../stores/pipelineStore';

export default function ImagePanel() {
  const { image, setImage, viewMode, code, setViewMode } = usePipelineStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(
    (file: File) => {
      const reader = new FileReader();
      reader.onload = () => setImage(reader.result as string);
      reader.readAsDataURL(file);
    },
    [setImage]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      const file = e.dataTransfer.files[0];
      if (file?.type.startsWith('image/')) handleFile(file);
    },
    [handleFile]
  );

  const handlePaste = useCallback(
    (e: React.ClipboardEvent) => {
      const file = e.clipboardData.files[0];
      if (file?.type.startsWith('image/')) handleFile(file);
    },
    [handleFile]
  );

  return (
    <div
      className="flex-1 flex flex-col bg-gray-900 rounded-xl overflow-hidden border border-gray-800 min-h-0"
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
      onPaste={handlePaste}
      tabIndex={0}
    >
      <div className="flex items-center gap-1 px-3 py-2 border-b border-gray-800 bg-gray-900/50">
        <button
          className={`px-3 py-1 text-xs rounded-md transition-colors ${
            viewMode === 'image' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
          }`}
          onClick={() => setViewMode('image')}
        >
          图片
        </button>
        <button
          className={`px-3 py-1 text-xs rounded-md transition-colors ${
            viewMode === 'preview' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
          }`}
          onClick={() => setViewMode('preview')}
        >
          预览
        </button>
      </div>

      <div className="flex-1 flex items-center justify-center p-4 min-h-0">
        {viewMode === 'image' ? (
          image ? (
            <img
              src={image}
              alt="上传的图片"
              className="max-w-full max-h-full object-contain rounded-lg"
            />
          ) : (
            <div className="text-center text-gray-500">
              <div className="text-5xl mb-3">🖼️</div>
              <p className="text-sm">拖拽图片到此处，或点击下方按钮上传</p>
              <p className="text-xs text-gray-600 mt-1">支持 Ctrl+V 粘贴图片</p>
              <button
                className="mt-4 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
                onClick={() => fileInputRef.current?.click()}
              >
                选择图片
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleFile(file);
                }}
              />
            </div>
          )
        ) : code ? (
          <iframe
            srcDoc={code}
            className="w-full h-full border-0 rounded-lg bg-white"
            title="预览"
          />
        ) : (
          <div className="text-center text-gray-500">
            <div className="text-5xl mb-3">📄</div>
            <p className="text-sm">还没有生成的代码</p>
            <p className="text-xs text-gray-600 mt-1">先上传图片并点击"分析→文字"，然后点击"文字→代码"</p>
          </div>
        )}
      </div>
    </div>
  );
}