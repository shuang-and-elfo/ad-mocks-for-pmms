import React from 'react';
import { MockConfig } from '../../types';
import { getImageUrl } from '../../utils/imageUrl';
import { ChevronRight, StoryLikeIcon, StoryMoreIcon, StarIcon } from '../icons';
import PollSticker from './PollSticker';
import QASticker from './QASticker';
import StickerCTA from './StickerCTA';
import CaptionCTA from './CaptionCTA';
import EndCard from './EndCard';

interface StoryChromeProps {
  config: MockConfig;
  children: React.ReactNode;
  showBottomCard?: boolean;
  showHeartOnCard?: boolean;
  showCTABar?: boolean;
  storySegment?: number;
}

export const CTA_BAR_H = 92; /* same height as Spotlight nav bar */

export const StoryProgressBar: React.FC<{ segments?: number; activeSegment?: number }> = ({ segments = 1, activeSegment = 0 }) => (
  <div
    className="absolute left-0 right-0 z-30"
    style={{ top: STORY_CONTENT_TOP + 8, paddingLeft: 12, paddingRight: 12 }}
  >
    <div className="flex" style={{ gap: 4 }}>
      {Array.from({ length: segments }).map((_, i) => (
        <div
          key={i}
          className="flex-1 overflow-hidden"
          style={{ height: 2, borderRadius: 1, backgroundColor: 'rgba(255,255,255,0.3)' }}
        >
          <div
            style={{
              width: i < activeSegment ? '100%' : i === activeSegment ? '33%' : '0%',
              height: '100%',
              borderRadius: 1,
              backgroundColor: '#fff',
            }}
          />
        </div>
      ))}
    </div>
  </div>
);

export const BrandHeader: React.FC<{ config: MockConfig; hideTagline?: boolean }> = ({ config, hideTagline }) => (
  <div
    className="absolute left-0 right-0 z-30 flex items-center gap-2.5"
    style={{ top: 78, paddingLeft: 14, paddingRight: 14 }}
  >
    <div
      className="rounded-full overflow-hidden flex-shrink-0"
      style={{ width: 36, height: 36, backgroundColor: config.brandLogoBg }}
    >
      {getImageUrl(config.brandLogo) ? (
        <img src={getImageUrl(config.brandLogo)!} alt="" className="w-full h-full object-contain" />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-500" />
      )}
    </div>
    <div className="flex-1 min-w-0" style={{ marginTop: hideTagline ? 0 : -1 }}>
      <div className="flex items-center" style={{ gap: 4 }}>
        <span className="truncate" style={{ fontSize: 13, lineHeight: '16px', fontWeight: 600, color: '#fff', marginLeft: -1 }}>
          {config.brandName}
        </span>
        <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>·</span>
        <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>Ad</span>
      </div>
      {!hideTagline && (
        <div className="truncate min-w-0" style={{ marginTop: -6 }}>
          <span className="truncate" style={{ fontSize: 12, lineHeight: '15px', color: 'rgba(255,255,255,0.85)', fontWeight: 600, marginLeft: -1 }}>{config.brandTagline}</span>
        </div>
      )}
    </div>
    <div className="flex-shrink-0" style={{ marginRight: 0 }}>
      <StoryMoreIcon height={24} />
    </div>
  </div>
);

const BottomCard: React.FC<{ config: MockConfig; showHeart: boolean }> = ({ config, showHeart }) => (
  <div
    className="absolute z-30 flex items-end"
    style={{ bottom: CTA_BAR_H + 8, left: 12 }}
  >
    {/* Tappable card — 309 x 90, black 40% bg */}
    <div
      className="flex items-center overflow-hidden"
      style={{
        width: 305,
        height: 90,
        flexShrink: 0,
        padding: 8,
        gap: 8,
        borderRadius: 14,
        background: 'rgba(0,0,0,0.4)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
      }}
    >
      <div
        className="overflow-hidden flex-shrink-0"
        style={{ width: 74, height: 74, borderRadius: 10, backgroundColor: config.brandLogoBg }}
      >
        {getImageUrl(config.brandLogo) ? (
          <img src={getImageUrl(config.brandLogo)!} alt="" className="w-full h-full object-contain" />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-gray-300/50 to-gray-500/50" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="truncate" style={{ fontSize: 14, lineHeight: '17px', fontWeight: 600, color: '#fff', marginLeft: -1 }}>
          {config.brandName}
        </div>
        <div className="truncate min-w-0" style={{ marginTop: config.formatType === 'app-install' ? 4 : 0 }}>
          {config.formatType === 'app-install' ? (
            <span className="flex items-center gap-1" style={{ fontSize: 13, lineHeight: '16px', color: 'rgba(255,255,255,0.85)', fontWeight: 600 }}>
              <span className="flex items-center" style={{ gap: 1 }}>
                {Array.from({ length: 5 }).map((_, i) => <StarIcon key={i} size={11} />)}
              </span>
              {config.appRating}
            </span>
          ) : (
            <span className="truncate" style={{ fontSize: 13, lineHeight: '16px', color: 'rgba(255,255,255,0.85)', fontWeight: 600 }}>
              {config.brandTagline}
            </span>
          )}
        </div>
        <div className="truncate" style={{ fontSize: 11, lineHeight: '14px', color: 'rgba(255,255,255,0.45)', marginTop: config.formatType === 'app-install' ? 4 : 1 }}>
          {config.url}
        </div>
      </div>
      <ChevronRight size={22} className="flex-shrink-0 opacity-60" />
    </div>

    {/* Heart — 16px right of card (same position as FloatingHeart for Domino) */}
    {showHeart && (
      <div className="flex-shrink-0" style={{ marginLeft: 16, filter: 'drop-shadow(0 1px 3px rgba(0,0,0,0.25))' }}>
        <StoryLikeIcon size={43} />
      </div>
    )}
  </div>
);

/* Like button position: 12 (padding) + 305 (card width) + 16 (gap) = same for Snap Ad and Domino */
const STORY_LIKE_LEFT = 12 + 305 + 16;

const FloatingHeart: React.FC = () => (
  <div className="absolute z-30" style={{ bottom: CTA_BAR_H + 8, left: STORY_LIKE_LEFT, filter: 'drop-shadow(0 1px 3px rgba(0,0,0,0.25))' }}>
    <StoryLikeIcon size={43} />
  </div>
);

export const BottomCTABar: React.FC<{ config: MockConfig }> = ({ config }) => (
  <div
    className="absolute bottom-0 left-0 right-0 z-30 flex items-center justify-center"
    style={{
      height: CTA_BAR_H,
      backgroundColor: '#000',
      paddingLeft: 8,
      paddingRight: 8,
      paddingTop: 14,
      paddingBottom: 36,
      gap: 12,
    }}
  >
    {/* CTA pill — 309 x 54, black fill, gray border */}
    <button
      className="flex items-center justify-center font-semibold"
      style={{
        width: 309,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#000',
        border: '1px solid #444546',
        color: '#fff',
        fontSize: 16,
        flexShrink: 0,
      }}
    >
      {config.ctaText}
    </button>

    {/* Send button — 60 x 48 */}
    <div className="flex-shrink-0">
      <img src={getImageUrl('/icons/story-send-new.png')!} width={60} height={48} alt="" draggable={false} style={{ display: 'block' }} />
    </div>
  </div>
);

export const STORY_CONTENT_TOP = 59; /* 47 + 12px shift down */
const CONTENT_RADIUS = 12;

const StoryChrome: React.FC<StoryChromeProps> = ({
  config, children,
  showBottomCard = true,
  showHeartOnCard = true,
  showCTABar = true,
  storySegment = 0,
}) => {
  const isEndCard = config.showEndCard && storySegment === 1;
  const segmentCount = config.showEndCard ? 2 : 1;

  return (
  <div className="absolute inset-0 bg-black">
    {/* Content canvas — rounded corners, starts below status bar */}
    <div
      className="absolute overflow-hidden z-10"
      style={{
        top: STORY_CONTENT_TOP,
        bottom: isEndCard ? 0 : CTA_BAR_H,
        left: 4,
        right: 4,
        borderRadius: CONTENT_RADIUS,
      }}
    >
      {children}
      {isEndCard && (
        <div
          className="absolute inset-0 z-40 flex items-center justify-center"
          style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}
        >
          <EndCard config={config} />
        </div>
      )}
    </div>
    {/* Top gradient for brand header contrast */}
    <div
      className="absolute left-0 right-0 z-20 pointer-events-none"
      style={{ top: STORY_CONTENT_TOP, left: 4, right: 4, height: 96, borderRadius: `${CONTENT_RADIUS}px ${CONTENT_RADIUS}px 0 0`, background: 'linear-gradient(to bottom, rgba(0,0,0,0.7), rgba(0,0,0,0))' }}
    />
    <StoryProgressBar segments={segmentCount} activeSegment={storySegment} />
    <BrandHeader config={config} hideTagline={!isEndCard && config.attachmentType === 'caption-cta'} />
    {isEndCard ? null : config.attachmentType === 'caption-cta' ? (
      <>
        <div
          className="absolute z-30"
          style={{ bottom: CTA_BAR_H + 110, left: 4, right: 4 }}
        >
          <CaptionCTA config={config} />
        </div>
        <FloatingHeart />
      </>
    ) : config.attachmentType === 'poll-sticker' ? (
      <>
        <div
          className="absolute z-30 flex justify-center"
          style={{ bottom: CTA_BAR_H + 140, left: 0, right: 0 }}
        >
          <PollSticker config={config} />
        </div>
        <FloatingHeart />
      </>
    ) : config.attachmentType === 'qa-sticker' ? (
      <>
        <div
          className="absolute z-30 flex justify-center"
          style={{ bottom: CTA_BAR_H + 60, left: 0, right: 0 }}
        >
          <QASticker config={config} />
        </div>
        <FloatingHeart />
      </>
    ) : config.attachmentType === 'sticker-cta' ? (
      <>
        <div
          className="absolute z-30 flex justify-center"
          style={{ bottom: CTA_BAR_H + 60, left: 0, right: 0 }}
        >
          <StickerCTA config={config} />
        </div>
        <FloatingHeart />
      </>
    ) : showBottomCard ? (
      <BottomCard config={config} showHeart={showHeartOnCard} />
    ) : (
      <FloatingHeart />
    )}
    {!isEndCard && showCTABar && <BottomCTABar config={config} />}
  </div>
  );
};

export default StoryChrome;
