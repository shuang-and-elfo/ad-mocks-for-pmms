import { useState, useCallback } from 'react';
import { MockConfig, DEFAULT_CONFIG } from './types';
import InputPanel from './components/InputPanel';
import PreviewPanel from './components/PreviewPanel';

function App() {
  const [config, setConfig] = useState<MockConfig>(DEFAULT_CONFIG);
  const [activeQuickFill, setActiveQuickFill] = useState<string | null>(null);

  const handleChange = useCallback((update: Partial<MockConfig>) => {
    setConfig((prev) => ({ ...prev, ...update }));
  }, []);

  const handleLoadExample = useCallback((newConfig: MockConfig, exampleKey?: string | null) => {
    setConfig(newConfig);
    setActiveQuickFill(exampleKey ?? null);
  }, []);

  return (
    <div className="h-screen flex">
      {/* Left panel - inputs (50%) */}
      <div className="flex-1 min-w-0 border-r border-white/10 bg-[#0a0a0a]">
        <InputPanel config={config} onChange={handleChange} onLoadExample={handleLoadExample} activeQuickFill={activeQuickFill} />
      </div>
      {/* Right panel - preview (50%) */}
      <div className="flex-1 min-w-0">
        <PreviewPanel config={config} onChange={handleChange} />
      </div>
    </div>
  );
}

export default App;
