import React from 'react';
import { MockConfig } from '../../types';
import { getImageUrl } from '../../utils/imageUrl';
import { STATUS_BAR_H } from '../IPhoneFrame';
import {
  SpotlightBottomNav,
  SpotlightLikeIcon,
  SpotlightMoreIcon,
  SpotlightShareIcon,
} from '../icons';

interface SpotlightChromeProps {
  config: MockConfig;
  children: React.ReactNode;
  showCTA?: boolean;
}

/* Header below status bar: profile 40, pills 34h, icons 24 — spacing from reference header */
const SPOTLIGHT_HEADER_H = 44;
const HEADER_PADDING_X = 12;
const HEADER_GAP = 10;
const PROFILE_SIZE = 36;
const PILL_H = 34;
const HEADER_ICON_SIZE = 24;
const HEADER_ICON_GAP = 12;

const SpotlightHeader: React.FC = () => (
  <div
    className="absolute left-0 right-0 z-20 flex items-center pointer-events-none"
    style={{ top: STATUS_BAR_H, height: SPOTLIGHT_HEADER_H, paddingLeft: HEADER_PADDING_X, paddingRight: HEADER_PADDING_X, gap: HEADER_GAP }}
  >
    <img src={getImageUrl('/icons/spotlight-header/profile.png')!} alt="" width={PROFILE_SIZE} height={PROFILE_SIZE} className="flex-shrink-0 rounded-full object-cover" style={{ display: 'block' }} />
    <img src={getImageUrl('/icons/spotlight-header/icon-search.png')!} alt="" width={HEADER_ICON_SIZE} height={HEADER_ICON_SIZE} className="flex-shrink-0 object-contain" style={{ display: 'block', mixBlendMode: 'screen', opacity: 0.5 }} />
    <div className="flex-1 min-w-0 flex items-center justify-center" style={{ gap: HEADER_GAP }}>
      <div
        className="flex-shrink-0 flex items-center justify-center"
        style={{ height: 28, paddingLeft: 14, paddingRight: 14, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.3)' }}
      >
        <span style={{ fontSize: 14, fontWeight: 600, color: '#fff' }}>For You</span>
      </div>
      <span className="flex-shrink-0" style={{ fontSize: 14, fontWeight: 600, color: 'rgba(255,255,255,0.7)' }}>Following</span>
    </div>
    <div className="flex items-center flex-shrink-0" style={{ gap: HEADER_ICON_GAP }}>
      <img src={getImageUrl('/icons/spotlight-header/icon-add-person.png')!} alt="" width={HEADER_ICON_SIZE} height={HEADER_ICON_SIZE} className="object-contain" style={{ display: 'block', mixBlendMode: 'screen', opacity: 0.5 }} />
      <img src={getImageUrl('/icons/spotlight-header/icon-add-content.png')!} alt="" width={HEADER_ICON_SIZE} height={HEADER_ICON_SIZE} className="object-contain" style={{ display: 'block', mixBlendMode: 'screen', opacity: 0.5 }} />
    </div>
  </div>
);

/* Nav bar: 70px visible content + 22px home-indicator handle = 92px total (reduced 12px) */
const NAV_BAR_H = 92;
const NAV_CONTENT_H = 70;

const ICON_SIZE = 36;
const ICON_GAP = 12;

/* Right-side icon stack: bottom-align with CTA row, 12px gap above CTA (CTA height 40, so icons bottom = NAV_BAR_H + 12 + 40 + 12) */
const RightSideIcons: React.FC<{ config: MockConfig }> = ({ config }) => (
  <div
    className="absolute z-30 flex flex-col items-center"
    style={{ right: 10, bottom: NAV_BAR_H + 12 + 40 + 12 - 48, gap: ICON_GAP }}
  >
    {/* Avatar + more button */}
    <div className="relative" style={{ width: ICON_SIZE, height: ICON_SIZE }}>
      <div
        className="rounded-full overflow-hidden"
        style={{ width: ICON_SIZE, height: ICON_SIZE, border: '2px solid white', backgroundColor: config.brandLogoBg }}
      >
        {getImageUrl(config.brandLogo) ? (
          <img src={getImageUrl(config.brandLogo)!} alt="" className="w-full h-full object-contain" />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-500" />
        )}
      </div>
      <div className="absolute left-1/2" style={{ bottom: -7, transform: 'translateX(-50%)' }}>
        <SpotlightMoreIcon size={18} />
      </div>
    </div>

    <SpotlightLikeIcon size={ICON_SIZE} />
    <SpotlightShareIcon size={ICON_SIZE} />
  </div>
);

const BottomSection: React.FC<{ config: MockConfig; showCTA?: boolean }> = ({ config, showCTA }) => (
  <div
    className="absolute left-0 right-0 z-30"
    style={{ bottom: NAV_BAR_H + 12, paddingLeft: 8, paddingRight: 10 + ICON_SIZE + 12 }}
  >
    <div className="flex items-center" style={{ gap: 7, marginBottom: 2 }}>
      <div
        className="rounded-full overflow-hidden flex-shrink-0"
        style={{ width: 28, height: 28, backgroundColor: config.brandLogoBg }}
      >
        {getImageUrl(config.brandLogo) ? (
          <img src={getImageUrl(config.brandLogo)!} alt="" className="w-full h-full object-contain" />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-500" />
        )}
      </div>
      <span style={{ fontSize: 16, lineHeight: '20px', fontWeight: 600, color: '#fff', marginLeft: -1 }}>
        {config.brandName}
      </span>
    </div>

    <div className="flex items-center justify-between" style={{ marginBottom: showCTA ? 8 : 0 }}>
      <div>
        <span style={{ fontSize: 14, lineHeight: '18px', color: 'rgba(255,255,255,0.85)', fontWeight: 600 }}>{config.brandTagline}</span>
      </div>
      <div
        className="flex items-center justify-center flex-shrink-0"
        style={{ width: 32, height: 24, borderRadius: 8, backgroundColor: 'rgba(0,0,0,0.3)' }}
      >
        <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.55)' }}>Ad</span>
      </div>
    </div>

    {showCTA && (
      <button
        className="w-full flex items-center justify-center font-semibold"
        style={{ height: 40, borderRadius: 20, backgroundColor: '#EFEFEF', color: '#000', fontSize: 14 }}
      >
        {config.ctaText}
      </button>
    )}
  </div>
);

const BottomNavBar: React.FC = () => (
  <div
    className="absolute bottom-0 left-0 right-0 z-30 flex items-end justify-center"
    style={{ height: NAV_BAR_H, backgroundColor: '#000', paddingBottom: 22, borderTop: '1px solid rgba(255,255,255,0.08)' }}
  >
    <div className="flex items-center justify-center" style={{ height: NAV_CONTENT_H }}>
      <SpotlightBottomNav width={361} />
    </div>
  </div>
);

const SpotlightChrome: React.FC<SpotlightChromeProps> = ({ config, children, showCTA = true }) => (
  <div className="absolute inset-0">
    {/* Content full bleed (header overlays on top) */}
    {children}
    {/* Dark gradient at top behind header so header stays readable */}
    <div
      className="absolute left-0 right-0 z-10 pointer-events-none"
      style={{
        top: STATUS_BAR_H,
        height: 80,
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.6), rgba(0,0,0,0))',
      }}
    />
    <SpotlightHeader />
    {/* Bottom gradient for metadata contrast */}
    <div
      className="absolute bottom-0 left-0 right-0 z-20 pointer-events-none"
      style={{ height: 404, background: 'linear-gradient(to bottom, rgba(0,0,0,0), rgba(0,0,0,1))' }}
    />
    <RightSideIcons config={config} />
    <BottomSection config={config} showCTA={showCTA} />
    <BottomNavBar />
  </div>
);

export default SpotlightChrome;
