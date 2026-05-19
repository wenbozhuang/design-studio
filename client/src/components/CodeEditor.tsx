import { usePipelineStore } from '../stores/pipelineStore';

export default function CodeEditor() {
  const { code, setCode, loading } = usePipelineStore();

  return (
    <div className="flex flex-col bg-gray-900 rounded-xl border border-gray-800 overflow-hidden h-[30%] min-h-[120px]">
      <div className="flex items-center gap-2 px-3 py-2 border-b border-gray-800 bg-gray-900/50 shrink-0">
        <span className="text-xs text-gray-400 uppercase tracking-wider">代码</span>
        {loading.generatingCode && (
          <span className="text-xs text-green-400 animate-pulse">生成中...</span>
        )}
      </div>
      <textarea
        className="flex-1 bg-transparent text-green-300 text-sm p-3 resize-none outline-none placeholder-gray-600 font-mono min-h-0"
        placeholder="点击「文字→代码」生成 HTML/CSS，或直接粘贴你的代码..."
        value={code}
        onChange={(e) => setCode(e.target.value)}
        spellCheck={false}
      />
    </div>
  );
}