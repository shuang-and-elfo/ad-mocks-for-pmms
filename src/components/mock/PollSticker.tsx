import React from 'react';
import { MockConfig } from '../../types';

interface PollStickerProps {
  config: MockConfig;
}

const PollSticker: React.FC<PollStickerProps> = ({ config }) => (
  <div className="flex flex-col items-center" style={{ width: 280 }}>
    <div
      className="w-full text-center"
      style={{
        fontSize: 20,
        fontWeight: 700,
        color: '#fff',
        marginBottom: 16,
        textShadow: '0 2px 8px rgba(0,0,0,0.6)',
      }}
    >
      {config.pollQuestion}
    </div>
    <div className="flex items-center justify-center" style={{ gap: 24 }}>
      {[config.pollEmoji1, config.pollEmoji2].map((emoji, i) => (
        <div
          key={i}
          className="flex items-center justify-center"
          style={{
            width: 72,
            height: 72,
            borderRadius: '50%',
            backgroundColor: 'rgba(255,255,255,0.95)',
            boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
            fontSize: 36,
            color: '#000',
          }}
        >
          {emoji}
        </div>
      ))}
    </div>
  </div>
);

export default PollSticker;
