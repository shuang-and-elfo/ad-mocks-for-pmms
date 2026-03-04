import React from 'react';
import { MockConfig } from '../../types';

interface CaptionCTAProps {
  config: MockConfig;
}

const CaptionCTA: React.FC<CaptionCTAProps> = ({ config }) => (
  <div
    className="flex items-center justify-center"
    style={{
      width: '100%',
      height: 34,
      backgroundColor: 'rgba(0,0,0,0.7)',
      gap: 10,
      paddingLeft: 16,
      paddingRight: 16,
    }}
  >
    <span style={{ fontSize: 16, fontWeight: 500, color: '#fff', whiteSpace: 'nowrap' }}>
      {config.brandTagline}
    </span>
    <span
      style={{
        fontSize: 16,
        fontWeight: 600,
        color: '#FFFC00',
        textDecoration: 'underline',
        textUnderlineOffset: 2,
        whiteSpace: 'nowrap',
      }}
    >
      {config.ctaText}
    </span>
  </div>
);

export default CaptionCTA;
