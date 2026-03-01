import React from 'react';
import { getImageUrl } from '../../utils/imageUrl';

// Icon images are provided at 3× resolution; use display size = pixel dimensions ÷ 3 for sharp rendering.

export const SpotlightAddIcon: React.FC<{ size?: number }> = ({ size = 22 }) => (
  <img src={getImageUrl('/icons/spotlight-add.png')!} width={size} height={size} alt="" draggable={false} />
);

export const SpotlightBottomNav: React.FC<{ width?: number }> = ({ width = 341 }) => (
  <img src={getImageUrl('/icons/spotlight-bottom-nav.png')!} width={width} height={Math.round(width * (136 / 1024))} alt="" draggable={false} />
);

export const SpotlightLikeIcon: React.FC<{ size?: number }> = ({ size = 45 }) => (
  <img src={getImageUrl('/icons/spotlight-like.png')!} width={size} height={Math.round(size * (130 / 136))} alt="" draggable={false} />
);

export const SpotlightMoreIcon: React.FC<{ size?: number }> = ({ size = 40 }) => (
  <img src={getImageUrl('/icons/spotlight-more.png')!} width={size} height={size} alt="" draggable={false} />
);

export const SpotlightShareIcon: React.FC<{ size?: number }> = ({ size = 45 }) => (
  <img src={getImageUrl('/icons/spotlight-share.png')!} width={size} height={Math.round(size * (130 / 136))} alt="" draggable={false} />
);

export const SpotlightTopIcons: React.FC<{ width?: number }> = ({ width = 341 }) => (
  <img src={getImageUrl('/icons/spotlight-top-icons.png')!} width={width} height={Math.round(width * (195 / 1024))} alt="" draggable={false} />
);

export const StoryLikeIcon: React.FC<{ size?: number }> = ({ size = 52 }) => (
  <img src={getImageUrl('/icons/story-like.png')!} width={size} height={size} alt="" draggable={false} />
);

export const StoryMoreIcon: React.FC<{ height?: number }> = ({ height = 34 }) => (
  <img src={getImageUrl('/icons/story-more.png')!} width={Math.round(height * (72 / 102))} height={height} alt="" draggable={false} />
);

export const StorySendIcon: React.FC<{ size?: number }> = ({ size = 24 }) => (
  <img src={getImageUrl('/icons/story-send.png')!} width={size} height={size} alt="" draggable={false} />
);

export const StarIcon: React.FC<{ size?: number }> = ({ size = 12 }) => (
  <img src={getImageUrl('/icons/star.png')!} width={size} height={size} alt="" draggable={false} />
);

// Status bar icons remain as SVGs since they're standard iOS chrome

export const WifiIcon: React.FC = () => (
  <svg width="15" height="11" viewBox="0 0 15 11" fill="none">
    <path d="M7.5 10.5l2.5-3c-1.4-1.1-3.6-1.1-5 0l2.5 3z" fill="white"/>
    <path d="M3.5 6c2.2-1.8 5.8-1.8 8 0" stroke="white" strokeWidth="1.2" strokeLinecap="round" fill="none"/>
    <path d="M1 3.5c3.6-2.7 9.4-2.7 13 0" stroke="white" strokeWidth="1.2" strokeLinecap="round" fill="none"/>
  </svg>
);

export const CellularIcon: React.FC = () => (
  <svg width="17" height="12" viewBox="0 0 17 12" fill="none">
    <rect x="0" y="9" width="3" height="3" rx="0.5" fill="white"/>
    <rect x="4.5" y="6" width="3" height="6" rx="0.5" fill="white"/>
    <rect x="9" y="3" width="3" height="9" rx="0.5" fill="white"/>
    <rect x="13.5" y="0" width="3" height="12" rx="0.5" fill="white"/>
  </svg>
);

export const BatteryIcon: React.FC = () => (
  <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
    <rect x="0.5" y="0.5" width="21" height="11" rx="2" stroke="white" strokeWidth="1"/>
    <rect x="2" y="2" width="18" height="8" rx="1" fill="white"/>
    <rect x="23" y="3.5" width="2" height="5" rx="1" fill="white"/>
  </svg>
);

export const ChevronRight: React.FC<{ size?: number; className?: string }> = ({ size = 20, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M9 18l6-6-6-6" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
