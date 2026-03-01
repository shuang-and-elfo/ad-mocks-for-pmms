import { useState, useCallback, useEffect } from 'react';
import { MockConfig, DEFAULT_CONFIG } from './types';
import { compressConfigImages } from './compressImageForStorage';
import InputPanel from './components/InputPanel';
import PreviewPanel from './components/PreviewPanel';

const STORAGE_KEY = 'ad-mocks-pmm-config';

function loadSavedConfig(): MockConfig | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<MockConfig>;
    const merged: MockConfig = { ...DEFAULT_CONFIG, ...parsed };
    if (Array.isArray(merged.dominoTiles) && merged.dominoTiles.length === merged.dominoTileCount) {
      // keep as-is
    } else {
      const defaultTile = { productName: 'Product Name', price: '$99.99', image: null as string | null };
      merged.dominoTiles = Array.from(
        { length: merged.dominoTileCount },
        (_, i) => merged.dominoTiles?.[i] ?? defaultTile
      );
    }
    // Migration: ensure 4-tile layout version when using 4 tiles (e.g. old saved configs or examples)
    if (merged.dominoTileCount === 4 && merged.dominoFourTileLayout !== 'v1' && merged.dominoFourTileLayout !== 'v2') {
      merged.dominoFourTileLayout = 'v2';
    }
    return merged;
  } catch {
    return null;
  }
}

function App() {
  const [config, setConfig] = useState<MockConfig>(() => loadSavedConfig() ?? DEFAULT_CONFIG);
  const [activeQuickFill, setActiveQuickFill] = useState<string | null>(null);

  const handleChange = useCallback((update: Partial<MockConfig>) => {
    setConfig((prev) => ({ ...prev, ...update }));
  }, []);

  const handleLoadExample = useCallback((newConfig: MockConfig, exampleKey?: string | null) => {
    setConfig(newConfig);
    setActiveQuickFill(exampleKey ?? null);
  }, []);

  useEffect(() => {
    const t = setTimeout(async () => {
      try {
        const toSave = await compressConfigImages(config);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
      } catch {
        // quota exceeded or compression failed; skip save
      }
    }, 500);
    return () => clearTimeout(t);
  }, [config]);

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
