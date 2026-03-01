import React, { useRef, useState, useEffect } from 'react';
import { MockConfig } from '../types';
import { useExport } from '../hooks/useExport';
import IPhoneFrame, { SCREEN_W, SCREEN_H } from './IPhoneFrame';
import SnapAdMock from './mock/SnapAdMock';
import DominoMock from './mock/DominoMock';
import AppInstallMock from './mock/AppInstallMock';
import SponsoredSnapMock from './mock/SponsoredSnapMock';
import ChatFeedFrame from './mock/ChatFeedFrame';

interface PreviewPanelProps {
  config: MockConfig;
  onChange?: (update: Partial<MockConfig>) => void;
}

const PreviewPanel: React.FC<PreviewPanelProps> = ({ config, onChange }) => {
  const mockRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { download, copyToClipboard } = useExport(mockRef);
  const [copied, setCopied] = useState(false);
  const [scale, setScale] = useState(0.55);
  const [sponsoredFrameIndex, setSponsoredFrameIndex] = useState(0);

  useEffect(() => {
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
  }, [config.includeIPhoneFrame]);

  useEffect(() => {
    if (config.formatType !== 'sponsored-snap') setSponsoredFrameIndex(0);
  }, [config.formatType]);

  const handleCopy = async () => {
    const success = await copyToClipboard();
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const renderMock = () => {
    switch (config.formatType) {
      case 'snap-ad':
        return <SnapAdMock config={config} />;
      case 'domino':
        return <DominoMock config={config} />;
      case 'app-install':
        return <AppInstallMock config={config} />;
      case 'sponsored-snap':
        return sponsoredFrameIndex === 0 ? (
          <ChatFeedFrame config={config} onAdThumbnailTap={() => setSponsoredFrameIndex(1)} />
        ) : (
          <SponsoredSnapMock config={config} />
        );
      default:
        return <SnapAdMock config={config} />;
    }
  };

  return (
    <div ref={containerRef} className="h-full flex flex-col items-center justify-center bg-[#111] relative">
      {/* Mock preview */}
      <div
        className="flex-1 flex items-center justify-center w-full"
        style={{ minHeight: 0 }}
      >
        <div style={{ transform: `scale(${scale * 0.8})`, transformOrigin: 'center center' }}>
          <div className="flex flex-col items-center gap-3">
            {/* Sponsored Snap: Chat feed | Story toggle (unchanged) */}
            {config.formatType === 'sponsored-snap' && (
              <div className="flex rounded-full border border-white/25 bg-white/10 p-1">
                <button
                  type="button"
                  onClick={() => setSponsoredFrameIndex(0)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors border ${
                    sponsoredFrameIndex === 0
                      ? 'border-[#FFFC00]/80 bg-transparent text-white'
                      : 'border-transparent text-white/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  Chat feed
                </button>
                <button
                  type="button"
                  onClick={() => setSponsoredFrameIndex(1)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors border ${
                    sponsoredFrameIndex === 1
                      ? 'border-[#FFFC00]/80 bg-transparent text-white'
                      : 'border-transparent text-white/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  Story
                </button>
              </div>
            )}
            {/* All other formats: Surface (Story | Spotlight) centered above the iPhone */}
            {config.formatType !== 'sponsored-snap' && onChange && (
              <div
                className="flex justify-center w-full"
                style={{ width: config.includeIPhoneFrame ? SCREEN_W + 28 : SCREEN_W }}
              >
                <div
                  className="inline-flex rounded-full p-0.5"
                  style={{ backgroundColor: '#232323' }}
                >
                  {(['story', 'spotlight'] as const).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => onChange({ surface: s })}
                      className={`rounded-full px-4 py-2 text-sm font-medium transition-colors border ${
                        config.surface === s
                          ? 'border-[#FFFC00] bg-[#2a2a2a] text-white'
                          : 'border-transparent bg-transparent text-[#A9A9A9] hover:text-white/90'
                      }`}
                    >
                      {s === 'story' ? 'Story' : 'Spotlight'}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <div ref={mockRef} className="mock-preview">
              <IPhoneFrame
                showFrame={config.includeIPhoneFrame}
                statusBarStyle={config.formatType === 'sponsored-snap' && sponsoredFrameIndex === 0 ? 'light' : 'dark'}
              >
                {renderMock()}
              </IPhoneFrame>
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

      {/* Export buttons */}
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
      </div>
    </div>
  );
};

export default PreviewPanel;
