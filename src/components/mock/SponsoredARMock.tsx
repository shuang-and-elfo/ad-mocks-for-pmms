import React from 'react';
import { MockConfig } from '../../types';
import { getImageUrl } from '../../utils/imageUrl';
import StoryChrome from './StoryChrome';

interface SponsoredARMockProps {
  config: MockConfig;
  storySegment?: number;
}

const CreativeArea: React.FC<{ image: string | null }> = ({ image }) => (
  <div className="absolute inset-0">
    {image ? (
      <img src={image} alt="" className="w-full h-full object-cover" />
    ) : (
      <div
        className="w-full h-full flex items-center justify-center"
        style={{ background: 'linear-gradient(145deg, #111827 0%, #1f2937 45%, #111827 100%)' }}
      >
        <div className="text-center text-white/30">
          <svg width="50" height="50" viewBox="0 0 24 24" fill="none" className="mx-auto mb-2">
            <rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="1.5" />
            <path d="M8 12h8M12 8v8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <span className="text-[13px]">Upload AR creative</span>
        </div>
      </div>
    )}
  </div>
);

const AROverlay: React.FC = () => (
  <>
    <div
      className="absolute z-20"
      style={{
        right: 14,
        top: 82,
        padding: '6px 10px',
        borderRadius: 999,
        border: '1px solid rgba(255,255,255,0.35)',
        backgroundColor: 'rgba(0,0,0,0.35)',
        backdropFilter: 'blur(8px)',
      }}
    >
      <span style={{ fontSize: 12, fontWeight: 700, color: '#B4F6FF', letterSpacing: '0.2px' }}>AR</span>
    </div>
    <div
      className="absolute z-20"
      style={{
        left: '50%',
        bottom: 110,
        transform: 'translateX(-50%)',
        padding: '8px 14px',
        borderRadius: 999,
        border: '1px solid rgba(255,255,255,0.28)',
        backgroundColor: 'rgba(0,0,0,0.32)',
      }}
    >
      <span style={{ fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.92)' }}>Move device to explore in AR</span>
    </div>
  </>
);

const SponsoredARMock: React.FC<SponsoredARMockProps> = ({ config, storySegment = 0 }) => (
  <StoryChrome config={config} showBottomCard={false} showHeartOnCard={false} storySegment={storySegment}>
    <CreativeArea image={getImageUrl(config.creativeImage)} />
    <AROverlay />
  </StoryChrome>
);

export default SponsoredARMock;
