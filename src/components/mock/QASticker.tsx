import React from 'react';
import { MockConfig } from '../../types';
import { getImageUrl } from '../../utils/imageUrl';

interface QAStickerProps {
  config: MockConfig;
}

const LOGO_SIZE = 48;

const QASticker: React.FC<QAStickerProps> = ({ config }) => (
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
        paddingTop: LOGO_SIZE / 2 + 8,
        paddingBottom: 20,
        paddingLeft: 16,
        paddingRight: 16,
        boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
      }}
    >
    {/* Question */}
    <div
      className="w-full text-center"
      style={{
        fontSize: 17,
        fontWeight: 700,
        color: '#000',
        marginBottom: 14,
        lineHeight: '22px',
      }}
    >
      {config.qaQuestion}
    </div>

    {/* Answer rows */}
    <div className="w-full flex flex-col" style={{ gap: 8 }}>
      {config.qaOptions.map((option, i) => (
        <div
          key={i}
          className="flex items-center justify-center"
          style={{
            height: 44,
            borderRadius: 22,
            backgroundColor: '#EFEFEF',
            fontSize: 22,
            color: '#000',
          }}
        >
          {option}
        </div>
      ))}
    </div>
    </div>
  </div>
);

export default QASticker;
