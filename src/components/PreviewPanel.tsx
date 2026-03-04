import React, { useEffect, useRef, useState } from 'react';
import { GridPreset, MockConfig, PreviewMode } from '../types';
import { useExport } from '../hooks/useExport';
import { SCREEN_H, SCREEN_W } from './IPhoneFrame';
import MockPreview from './MockPreview';
import AllFormatsGrid from './AllFormatsGrid';
import { GRID_FORMATS, buildTileState } from '../constants/gridFormats';
import { getImageUrl } from '../utils/imageUrl';

interface PreviewPanelProps {
  config: MockConfig;
  onChange?: (update: Partial<MockConfig>) => void;
}

const PreviewPanel: React.FC<PreviewPanelProps> = ({ config, onChange }) => {
  const mockRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { download, copyToClipboard } = useExport(mockRef);
  const [previewMode, setPreviewMode] = useState<PreviewMode>(() => {
    const saved = localStorage.getItem('snapMock.previewMode');
    return saved === 'grid' ? 'grid' : 'single';
  });
  const [copied, setCopied] = useState(false);
  const [scale, setScale] = useState(0.55);
  const [sponsoredFrameIndex, setSponsoredFrameIndex] = useState(0);
  const [storySegment, setStorySegment] = useState(0);

  useEffect(() => {
    localStorage.setItem('snapMock.previewMode', previewMode);
  }, [previewMode]);

  useEffect(() => {
    if (previewMode === 'grid') return;
    const updateScale = () => {
      if (!containerRef.current) return;
      const { width, height } = containerRef.current.getBoundingClientRect();
      const mockW = config.includeIPhoneFrame ? SCREEN_W + 28 : SCREEN_W;
      const mockH = config.includeIPhoneFrame ? SCREEN_H + 28 : SCREEN_H;
      const padding = 40;
      const scaleX = (width - padding) / mockW;
      const scaleY = (height - padding - 60) / mockH;
      setScale(Math.min(scaleX, scaleY, 1));
    };

    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, [config.includeIPhoneFrame, previewMode]);

  useEffect(() => {
    if (config.formatType !== 'sponsored-snap') setSponsoredFrameIndex(0);
  }, [config.formatType]);

  useEffect(() => {
    if (config.formatType === 'sponsored-ar' && config.surface !== 'story') {
      onChange?.({ surface: 'story' });
    }
  }, [config.formatType, config.surface, onChange]);

  useEffect(() => {
    if (!config.showEndCard) setStorySegment(0);
  }, [config.showEndCard]);

  const handleCopy = async () => {
    const success = await copyToClipboard();
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleGridPresetPick = (preset: GridPreset) => {
    if (!onChange) return;
    const next = buildTileState(config, preset);
    onChange(next);
    setPreviewMode('single');
    setSponsoredFrameIndex(next.formatType === 'sponsored-snap' ? 1 : 0);
    setStorySegment(next.showEndCard ? 1 : 0);
  };

  return (
    <div ref={containerRef} className="h-full flex flex-col items-center bg-[#111] relative">
      <div className="w-full px-4 pt-4 pb-2 flex items-center justify-center gap-2">
        <div className="inline-flex items-center gap-1 rounded-full" style={{ backgroundColor: '#232323', padding: 3 }}>
          <button
            type="button"
            onClick={() => setPreviewMode('single')}
            className="rounded-full text-sm font-medium transition-colors"
            style={{
              padding: '6px 14px',
              border: previewMode === 'single' ? '1.5px solid #FFFC00' : '1.5px solid transparent',
              color: previewMode === 'single' ? '#fff' : '#888',
            }}
          >
            Single format
          </button>
          <button
            type="button"
            onClick={() => setPreviewMode('grid')}
            className="rounded-full text-sm font-medium transition-colors"
            style={{
              padding: '6px 14px',
              border: previewMode === 'grid' ? '1.5px solid #FFFC00' : '1.5px solid transparent',
              color: previewMode === 'grid' ? '#fff' : '#888',
            }}
          >
            All formats
          </button>
        </div>
      </div>

      {previewMode === 'single' ? (
        <>
          <div className="flex-1 flex items-center justify-center w-full" style={{ minHeight: 0 }}>
            <div style={{ transform: `scale(${scale * 0.8})`, transformOrigin: 'center center' }}>
              <div className="flex flex-col items-center gap-3">
                {config.formatType === 'sponsored-snap' && (
                  <div className="inline-flex items-center gap-1 rounded-full" style={{ backgroundColor: '#232323', padding: 3 }}>
                    <button
                      type="button"
                      onClick={() => setSponsoredFrameIndex(0)}
                      className="rounded-full text-sm font-medium transition-colors"
                      style={{
                        padding: '6px 16px',
                        border: sponsoredFrameIndex === 0 ? '1.5px solid #FFFC00' : '1.5px solid transparent',
                        color: sponsoredFrameIndex === 0 ? '#fff' : '#888',
                      }}
                    >
                      Chat feed
                    </button>
                    {config.showEndCard ? (
                      <div
                        className="inline-flex items-center gap-0.5 rounded-full"
                        style={{
                          border: sponsoredFrameIndex === 1 ? '1.5px solid #FFFC00' : '1.5px solid transparent',
                          padding: '0 2px',
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setSponsoredFrameIndex(1);
                            setStorySegment(0);
                          }}
                          className="text-sm font-medium"
                          style={{
                            padding: '6px 2px 6px 12px',
                            color: sponsoredFrameIndex === 1 ? '#fff' : '#888',
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                          }}
                        >
                          Story
                        </button>
                        {['1st', '2nd'].map((label, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => {
                              setSponsoredFrameIndex(1);
                              setStorySegment(i);
                            }}
                            className="rounded-full text-sm font-medium transition-colors"
                            style={{
                              padding: '4px 10px',
                              backgroundColor: sponsoredFrameIndex === 1 && storySegment === i ? '#444' : 'transparent',
                              color: sponsoredFrameIndex === 1 && storySegment === i ? '#fff' : '#888',
                            }}
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSponsoredFrameIndex(1)}
                        className="rounded-full text-sm font-medium transition-colors"
                        style={{
                          padding: '6px 16px',
                          border: sponsoredFrameIndex === 1 ? '1.5px solid #FFFC00' : '1.5px solid transparent',
                          color: sponsoredFrameIndex === 1 ? '#fff' : '#888',
                        }}
                      >
                        Story
                      </button>
                    )}
                  </div>
                )}
                {config.formatType !== 'sponsored-snap' && onChange && (
                  <div className="inline-flex items-center gap-1 rounded-full" style={{ backgroundColor: '#232323', padding: 3 }}>
                    {config.showEndCard ? (
                      <div
                        className="inline-flex items-center gap-0.5 rounded-full"
                        style={{
                          border: config.surface === 'story' ? '1.5px solid #FFFC00' : '1.5px solid transparent',
                          padding: '0 2px',
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            onChange({ surface: 'story' });
                            setStorySegment(0);
                          }}
                          className="text-sm font-medium"
                          style={{
                            padding: '6px 2px 6px 12px',
                            color: config.surface === 'story' ? '#fff' : '#888',
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                          }}
                        >
                          Story
                        </button>
                        {['1st', '2nd'].map((label, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => {
                              onChange({ surface: 'story' });
                              setStorySegment(i);
                            }}
                            className="rounded-full text-sm font-medium transition-colors"
                            style={{
                              padding: '4px 10px',
                              backgroundColor: config.surface === 'story' && storySegment === i ? '#444' : 'transparent',
                              color: config.surface === 'story' && storySegment === i ? '#fff' : '#888',
                            }}
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onChange({ surface: 'story' })}
                        className="rounded-full text-sm font-medium transition-colors"
                        style={{
                          padding: '6px 16px',
                          border: config.surface === 'story' ? '1.5px solid #FFFC00' : '1.5px solid transparent',
                          color: config.surface === 'story' ? '#fff' : '#888',
                        }}
                      >
                        Story
                      </button>
                    )}
                    {config.formatType !== 'sponsored-ar' && (
                      <button
                        type="button"
                        onClick={() => onChange({ surface: 'spotlight' })}
                        className="rounded-full text-sm font-medium transition-colors"
                        style={{
                          padding: '6px 16px',
                          border: config.surface === 'spotlight' ? '1.5px solid #FFFC00' : '1.5px solid transparent',
                          color: config.surface === 'spotlight' ? '#fff' : '#888',
                        }}
                      >
                        Spotlight
                      </button>
                    )}
                  </div>
                )}
                <div ref={mockRef} className="mock-preview">
                  <MockPreview
                    config={config}
                    storySegment={storySegment}
                    sponsoredFrameIndex={sponsoredFrameIndex}
                    onSponsoredAdThumbnailTap={() => setSponsoredFrameIndex(1)}
                  />
                </div>
                {onChange && (
                  <label className="flex items-center gap-2 cursor-pointer group" style={{ marginTop: 20, marginBottom: 20 }}>
                    <input
                      type="checkbox"
                      checked={config.includeIPhoneFrame}
                      onChange={(e) => onChange({ includeIPhoneFrame: e.target.checked })}
                      className="w-4 h-4 rounded border-white/20 bg-white/5 text-[#FFFC00] focus:ring-[#FFFC00]/50 focus:ring-offset-0 accent-[#FFFC00]"
                    />
                    <span className="text-base text-white/80 group-hover:text-white transition-colors">
                      Include iPhone frame
                    </span>
                  </label>
                )}
              </div>
            </div>
          </div>

          <div className="flex gap-3 pb-5 pt-3">
            <button
              onClick={handleCopy}
              className="px-6 py-2.5 bg-white/10 hover:bg-white/20 text-white text-sm font-medium rounded-full transition-colors flex items-center gap-2"
            >
              {copied ? (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Copied!
                </>
              ) : (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <rect x="9" y="9" width="13" height="13" rx="2" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                  Copy
                </>
              )}
            </button>
            <button
              onClick={() => download()}
              className="px-6 py-2.5 bg-[#FFFC00] hover:bg-[#FFFC00]/80 text-black text-sm font-medium rounded-full transition-colors flex items-center gap-2"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Download PNG
            </button>
            <button
              type="button"
              onClick={() => window.open('https://lensstudio.snapchat.com/', '_blank', 'noopener,noreferrer')}
              className="px-6 py-2.5 bg-white/10 hover:bg-white/20 text-white text-sm font-medium rounded-full transition-colors flex items-center gap-2"
            >
              <img src={getImageUrl('/icons/easy-lens.png') ?? undefined} alt="" className="w-4 h-4 rounded-sm object-contain" />
              Work in Easy Lens
            </button>
          </div>
        </>
      ) : (
        <AllFormatsGrid
          baseConfig={config}
          presets={GRID_FORMATS}
          onPickPreset={handleGridPresetPick}
        />
      )}
    </div>
  );
};

export default PreviewPanel;
