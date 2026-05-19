import { useState } from 'react';
import { useApiSettingsStore } from '../stores/apiSettingsStore';

export default function ApiSettings() {
  const store = useApiSettingsStore();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        className="px-3 py-1.5 text-xs bg-gray-800 text-gray-300 rounded-md hover:bg-gray-700 transition-colors"
        onClick={() => setOpen(true)}
        title="API 设置"
      >
        ⚙ API设置
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={() => setOpen(false)}>
          <div
            className="bg-gray-900 border border-gray-700 rounded-xl w-[480px] max-h-[80vh] overflow-y-auto p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-lg font-bold text-white mb-4">API 设置</h2>
            <p className="text-xs text-gray-500 mb-4">
              支持任意 OpenAI 兼容 API（DashScope、OpenAI、Ollama 等）
            </p>

            <div className="space-y-4">
              <div>
                <label className="block text-xs text-gray-400 mb-1">API Base URL</label>
                <input
                  className="w-full bg-gray-800 text-gray-200 text-sm px-3 py-2 rounded-lg border border-gray-700 outline-none focus:border-blue-500"
                  value={store.apiBase}
                  onChange={(e) => store.setApiBase(e.target.value)}
                  placeholder="https://dashscope.aliyuncs.com/compatible-mode/v1"
                />
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1">API Key</label>
                <input
                  className="w-full bg-gray-800 text-gray-200 text-sm px-3 py-2 rounded-lg border border-gray-700 outline-none focus:border-blue-500"
                  type="password"
                  value={store.apiKey}
                  onChange={(e) => store.setApiKey(e.target.value)}
                  placeholder="sk-xxxxxxxx"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-gray-400 mb-1">视觉模型</label>
                  <input
                    className="w-full bg-gray-800 text-gray-200 text-sm px-3 py-2 rounded-lg border border-gray-700 outline-none focus:border-blue-500"
                    value={store.visionModel}
                    onChange={(e) => store.setVisionModel(e.target.value)}
                    placeholder="qwen-vl-max"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">文本模型</label>
                  <input
                    className="w-full bg-gray-800 text-gray-200 text-sm px-3 py-2 rounded-lg border border-gray-700 outline-none focus:border-blue-500"
                    value={store.textModel}
                    onChange={(e) => store.setTextModel(e.target.value)}
                    placeholder="qwen-max"
                  />
                </div>
              </div>

              <div className="bg-gray-800/50 rounded-lg p-3 text-xs text-gray-500 space-y-1">
                <p className="text-gray-400 font-medium">常用配置参考：</p>
                <p>阿里云 DashScope: <code className="text-blue-400">https://dashscope.aliyuncs.com/compatible-mode/v1</code></p>
                <p>OpenAI: <code className="text-blue-400">https://api.openai.com/v1</code></p>
                <p>Ollama 本地: <code className="text-blue-400">http://localhost:11434/v1</code></p>
              </div>
            </div>

            <div className="flex justify-end gap-2 mt-6">
              <button
                className="px-4 py-2 text-xs bg-gray-800 text-gray-300 rounded-lg hover:bg-gray-700 transition-colors"
                onClick={() => setOpen(false)}
              >
                取消
              </button>
              <button
                className="px-4 py-2 text-xs bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                onClick={() => setOpen(false)}
              >
                确定
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}