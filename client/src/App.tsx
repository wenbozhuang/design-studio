import ImagePanel from './components/ImagePanel';
import TextEditor from './components/TextEditor';
import CodeEditor from './components/CodeEditor';
import PipelineBar from './components/PipelineBar';

export default function App() {
  return (
    <div className="h-screen flex flex-col bg-gray-950">
      <PipelineBar />
      <div className="flex flex-1 gap-3 p-3 min-h-0">
        <ImagePanel />
        <div className="w-[45%] flex flex-col gap-3 min-h-0">
          <TextEditor />
          <CodeEditor />
        </div>
      </div>
    </div>
  );
}