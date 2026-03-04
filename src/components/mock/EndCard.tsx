import React from 'react';
import { MockConfig } from '../../types';
import { getImageUrl } from '../../utils/imageUrl';

interface EndCardProps {
  config: MockConfig;
}

const LOGO_SIZE = 56;

const EndCard: React.FC<EndCardProps> = ({ config }) => (
  <div className="relative" style={{ width: 280, marginTop: LOGO_SIZE / 2 }}>
    {/* Brand logo — half in, half out */}
    <div
      className="absolute left-1/2 rounded-full overflow-hidden flex-shrink-0"
      style={{
        width: LOGO_SIZE,
        height: LOGO_SIZE,
        top: -(LOGO_SIZE / 2),
        transform: 'translateX(-50%)',
        backgroundColor: config.brandLogoBg,
        border: '3px solid #fff',
        zIndex: 1,
      }}
    >
      {getImageUrl(config.brandLogo) ? (
        <img src={getImageUrl(config.brandLogo)!} alt="" className="w-full h-full object-contain" />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-500" />
      )}
    </div>

    <div
      className="flex flex-col items-center"
      style={{
        width: '100%',
        borderRadius: 20,
        backgroundColor: '#fff',
        paddingTop: LOGO_SIZE / 2 + 12,
        paddingBottom: 24,
        paddingLeft: 24,
        paddingRight: 24,
        boxShadow: '0 4px 24px rgba(0,0,0,0.2)',
      }}
    >
      {/* Brand name */}
      <div
        className="text-center"
        style={{
          fontSize: 20,
          fontWeight: 700,
          color: '#000',
          lineHeight: '24px',
          marginBottom: 12,
        }}
      >
        {config.brandName}
      </div>

      {/* Headline */}
      <div
        className="text-center"
        style={{
          fontSize: 15,
          fontWeight: 400,
          color: '#000',
          lineHeight: '20px',
          marginBottom: 20,
        }}
      >
        {config.brandTagline}
      </div>

      {/* CTA button */}
      <button
        className="w-full flex items-center justify-center"
        style={{
          height: 48,
          borderRadius: 24,
          backgroundColor: '#000',
          color: '#fff',
          fontSize: 16,
          fontWeight: 600,
        }}
      >
        {config.ctaText}
      </button>
    </div>
  </div>
);

export default EndCard;
