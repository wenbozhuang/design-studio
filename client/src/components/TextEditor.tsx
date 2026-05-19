import { usePipelineStore } from '../stores/pipelineStore';

export default function TextEditor() {
  const { description, setDescription, loading } = usePipelineStore();

  return (
    <div className="flex flex-col bg-gray-900 rounded-xl border border-gray-800 overflow-hidden h-[30%] min-h-[120px]">
      <div className="flex items-center gap-2 px-3 py-2 border-b border-gray-800 bg-gray-900/50 shrink-0">
        <span className="text-xs text-gray-400 uppercase tracking-wider">文字描述</span>
        {loading.analyzing && (
          <span className="text-xs text-blue-400 animate-pulse">分析中...</span>
        )}
        {loading.reversing && (
          <span className="text-xs text-purple-400 animate-pulse">逆向分析中...</span>
        )}
      </div>
      <textarea
        className="flex-1 bg-transparent text-gray-200 text-sm p-3 resize-none outline-none placeholder-gray-600 min-h-0"
        placeholder="图片分析结果将显示在这里，你可以编辑后再生成代码..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        spellCheck={false}
      />
    </div>
  );
}