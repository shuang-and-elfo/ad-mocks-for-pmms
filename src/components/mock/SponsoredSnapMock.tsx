import React from 'react';
import { MockConfig } from '../../types';
import { getImageUrl } from '../../utils/imageUrl';
import StoryChrome from './StoryChrome';
import SpotlightChrome from './SpotlightChrome';

interface SponsoredSnapMockProps {
  config: MockConfig;
  storySegment?: number;
}

const CreativeArea: React.FC<{ image: string | null }> = ({ image }) => (
  <div className="absolute inset-0">
    {image ? (
      <img src={image} alt="" className="w-full h-full object-cover" />
    ) : (
      <div className="w-full h-full flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 40%, #0f3460 70%, #533483 100%)' }}>
        <div className="text-center text-white/30">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" className="mx-auto mb-2">
            <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="8.5" cy="8.5" r="1.5" fill="currentColor" />
            <path d="M21 15l-5-5L5 21" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          <span className="text-[13px]">Upload creative</span>
        </div>
      </div>
    )}
  </div>
);

const SponsoredSnapMock: React.FC<SponsoredSnapMockProps> = ({ config, storySegment = 0 }) => {
  if (config.surface === 'spotlight') {
    return (
      <SpotlightChrome config={config} showCTA={true}>
        <CreativeArea image={getImageUrl(config.creativeImage)} />
      </SpotlightChrome>
    );
  }

  return (
    <StoryChrome config={config} showBottomCard={true} showHeartOnCard={false} storySegment={storySegment}>
      <CreativeArea image={getImageUrl(config.creativeImage)} />
    </StoryChrome>
  );
};

export default SponsoredSnapMock;
