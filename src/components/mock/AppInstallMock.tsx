import React from 'react';
import { MockConfig } from '../../types';
import { getImageUrl } from '../../utils/imageUrl';
import StoryChrome from './StoryChrome';
import SpotlightChrome from './SpotlightChrome';
import { BrandHeader, StoryProgressBar, STORY_CONTENT_TOP, CTA_BAR_H } from './StoryChrome';
import { SpotlightBottomNav, SpotlightMoreIcon } from '../icons';
import AppStoreCard, { RatingPills } from './AppStoreCard';

interface AppInstallMockProps {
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

const NAV_BAR_H = 104;

const CONTENT_RADIUS = 12;

const StoryAppInstall: React.FC<{ config: MockConfig }> = ({ config }) => (
  <div className="absolute inset-0 bg-black">
    {/* Content canvas — same size as other Story formats */}
    <div
      className="absolute overflow-hidden z-10"
      style={{ top: STORY_CONTENT_TOP, bottom: CTA_BAR_H, left: 4, right: 4, borderRadius: CONTENT_RADIUS }}
    >
      <CreativeArea image={getImageUrl(config.creativeImage)} />
    </div>
    <div
      className="absolute left-0 right-0 z-20 pointer-events-none"
      style={{ top: STORY_CONTENT_TOP, left: 4, right: 4, height: 96, borderRadius: `${CONTENT_RADIUS}px ${CONTENT_RADIUS}px 0 0`, background: 'linear-gradient(to bottom, rgba(0,0,0,0.7), rgba(0,0,0,0))' }}
    />
    <StoryProgressBar />
    <BrandHeader config={config} />

    {/* Black bottom bar — same height as CTA bar, no buttons */}
    <div
      className="absolute bottom-0 left-0 right-0 z-30"
      style={{ height: CTA_BAR_H, backgroundColor: '#000' }}
    />

    {/* Rating pills — 12px above the App Store card */}
    <div className="absolute left-0 right-0 z-40" style={{ bottom: CTA_BAR_H - 36 + 72 + 12, paddingLeft: 16 }}>
      <RatingPills config={config} />
    </div>

    {/* App Store card — straddling content/bottom bar boundary */}
    <div
      className="absolute left-0 right-0 z-40"
      style={{ bottom: CTA_BAR_H - 36, paddingLeft: 12, paddingRight: 12 }}
    >
      <AppStoreCard config={config} />
    </div>
  </div>
);

const SpotlightAppInstall: React.FC<{ config: MockConfig }> = ({ config }) => (
  <div className="absolute inset-0">
    <CreativeArea image={getImageUrl(config.creativeImage)} />
    <div
      className="absolute bottom-0 left-0 right-0 z-20 pointer-events-none"
      style={{ height: 404, background: 'linear-gradient(to bottom, rgba(0,0,0,0), rgba(0,0,0,1))' }}
    />

    {/* "Ad" + "..." label — extra spacing above app card */}
    <div
      className="absolute left-0 right-0 z-30 flex items-center justify-between"
      style={{ bottom: NAV_BAR_H + 96, paddingLeft: 14, paddingRight: 12 }}
    >
      <div
        className="flex items-center justify-center flex-shrink-0"
        style={{ width: 32, height: 24, borderRadius: 8, backgroundColor: 'rgba(0,0,0,0.3)' }}
      >
        <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.55)' }}>Ad</span>
      </div>
      <SpotlightMoreIcon size={24} />
    </div>

    {/* App Store card */}
    <div
      className="absolute left-0 right-0 z-30"
      style={{ bottom: NAV_BAR_H + 6, paddingLeft: 12, paddingRight: 12 }}
    >
      <AppStoreCard config={config} />
    </div>

    {/* Nav bar */}
    <div
      className="absolute bottom-0 left-0 right-0 z-30 flex items-end justify-center"
      style={{ height: NAV_BAR_H, backgroundColor: '#000', paddingBottom: 22, borderTop: '1px solid rgba(255,255,255,0.08)' }}
    >
      <div className="flex items-center justify-center" style={{ height: 82 }}>
        <SpotlightBottomNav width={361} />
      </div>
    </div>
  </div>
);

const AppInstallMock: React.FC<AppInstallMockProps> = ({ config, storySegment = 0 }) => {
  if (config.appInstallAttachmentType === 'tappable-card') {
    const tappableConfig = { ...config, ctaText: config.ctaText || 'Install Now', attachmentType: 'tappable-card' as const };
    if (config.surface === 'spotlight') {
      return (
        <SpotlightChrome config={tappableConfig} showCTA={true}>
          <CreativeArea image={getImageUrl(config.creativeImage)} />
        </SpotlightChrome>
      );
    }
    return (
      <StoryChrome config={tappableConfig} showBottomCard={true} storySegment={storySegment}>
        <CreativeArea image={getImageUrl(config.creativeImage)} />
      </StoryChrome>
    );
  }

  if (config.surface === 'spotlight') {
    return <SpotlightAppInstall config={config} />;
  }
  return <StoryAppInstall config={config} />;
};

export default AppInstallMock;
