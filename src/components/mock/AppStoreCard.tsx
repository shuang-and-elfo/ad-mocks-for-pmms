import React from 'react';
import { MockConfig } from '../../types';
import { getImageUrl } from '../../utils/imageUrl';
import { StarIcon } from '../icons';

interface AppStoreCardProps {
  config: MockConfig;
}

const AppStoreCard: React.FC<AppStoreCardProps> = ({ config }) => {
  const displayIcon = config.appIcon ?? config.brandLogo;
  const displayName = config.appName || config.brandName;
  const displaySubtitle = config.appSubtitle || config.brandTagline;
  return (
  <div
    className="flex items-center overflow-hidden"
    style={{
      background: 'rgba(255,255,255,0.25)',
      backdropFilter: 'blur(80px)',
      WebkitBackdropFilter: 'blur(80px)',
      borderRadius: 16,
      padding: '12px 14px 12px 12px',
      gap: 10,
    }}
  >
    <div
      className="bg-white overflow-hidden flex-shrink-0"
      style={{ width: 56, height: 56, borderRadius: 12 }}
    >
      {getImageUrl(displayIcon) ? (
        <img src={getImageUrl(displayIcon)!} alt="" className="w-full h-full object-contain" />
      ) : (
        <div className="w-full h-full bg-white" />
      )}
    </div>

    <div className="flex-1 min-w-0">
      <div className="flex items-center" style={{ gap: 3, marginBottom: 1 }}>
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" fill="rgba(255,255,255,0.6)"/>
        </svg>
        <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', fontWeight: 500 }}>App Store</span>
      </div>
      <div className="font-bold text-white truncate" style={{ fontSize: 15, lineHeight: '19px' }}>
        {displayName}
      </div>
      <div className="truncate" style={{ fontSize: 12, lineHeight: '16px', color: 'rgba(255,255,255,0.6)' }}>
        {displaySubtitle}
      </div>
    </div>

    <button
      className="flex-shrink-0 font-bold"
      style={{
        backgroundColor: 'rgba(255,255,255,0.25)',
        color: '#fff',
        fontSize: 14,
        borderRadius: 14,
        padding: '6px 18px',
      }}
    >
      GET
    </button>
  </div>
  );
};

export const RatingPills: React.FC<{ config: MockConfig }> = ({ config }) => (
  <div className="flex items-center" style={{ gap: 8 }}>
    <div
      className="flex items-center justify-center font-semibold"
      style={{
        fontSize: 13,
        color: 'white',
        backgroundColor: 'rgba(0,0,0,0.25)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderRadius: 16,
        padding: '5px 14px',
      }}
    >
      {config.appPrice}
    </div>
    <div
      className="flex items-center font-semibold"
      style={{
        fontSize: 13,
        color: 'white',
        backgroundColor: 'rgba(0,0,0,0.25)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderRadius: 16,
        padding: '5px 14px',
        gap: 4,
      }}
    >
      {[1, 2, 3, 4, 5].map((i) => (
        <StarIcon key={i} size={11} />
      ))}
      <span style={{ marginLeft: 2 }}>{config.appRating}</span>
    </div>
  </div>
);

export default AppStoreCard;
