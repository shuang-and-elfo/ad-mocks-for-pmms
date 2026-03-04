import React from 'react';
import { MockConfig } from '../../types';
import { getImageUrl } from '../../utils/imageUrl';

interface StickerCTAProps {
  config: MockConfig;
}

const StickerCTA: React.FC<StickerCTAProps> = ({ config }) => (
  <div
    className="inline-flex items-center justify-center"
    style={{
      height: 48,
      paddingLeft: 12,
      paddingRight: 12,
      borderRadius: 12,
      backgroundColor: '#fff',
      gap: 8,
      boxShadow: '0 2px 12px rgba(0,0,0,0.15)',
    }}
  >
    <img
      src={getImageUrl('/icons/chain-link.png')!}
      alt=""
      width={24}
      height={24}
      style={{ display: 'block', flexShrink: 0 }}
    />
    <span style={{ fontSize: 22, fontWeight: 600, color: '#000', lineHeight: '28px' }}>
      {config.ctaText}
    </span>
  </div>
);

export default StickerCTA;
