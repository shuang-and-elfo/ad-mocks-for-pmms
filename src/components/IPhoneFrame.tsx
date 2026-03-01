import React from 'react';

interface IPhoneFrameProps {
  children: React.ReactNode;
  showFrame: boolean;
  /** 'light' = white bg + black text (e.g. Chat feed); 'dark' = black bg + white text */
  statusBarStyle?: 'light' | 'dark';
}

export const SCREEN_W = 393;
export const SCREEN_H = 852;

export const STATUS_BAR_H = 54;

const statusBarColor = { dark: { bg: 'black', text: 'white' }, light: { bg: 'white', text: 'black' } } as const;

const StatusBar: React.FC<{ style: 'light' | 'dark' }> = ({ style }) => {
  const c = statusBarColor[style];
  return (
    <div
      className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between overflow-hidden"
      style={{ height: STATUS_BAR_H, paddingTop: 12, paddingLeft: 28, paddingRight: 28, backgroundColor: c.bg }}
    >
      <span style={{ fontSize: 15, fontWeight: 600, color: c.text, letterSpacing: 0.2 }}>9:41</span>
      <div className="flex items-center gap-4 flex-shrink-0" style={{ height: 12 }}>
        <svg width={18} height={12} viewBox="0 0 18 12" fill="none" preserveAspectRatio="xMidYMid meet" style={{ display: 'block', flexShrink: 0 }}>
          <rect x="0" y="8" width="3" height="4" rx="0.5" fill={c.text} />
          <rect x="4" y="6" width="3" height="6" rx="0.5" fill={c.text} />
          <rect x="8" y="4" width="3" height="8" rx="0.5" fill={c.text} />
          <rect x="12" y="2" width="3" height="10" rx="0.5" fill={c.text} />
        </svg>
        <svg width={16} height={12} viewBox="0 0 16 12" fill="none" preserveAspectRatio="xMidYMid meet" style={{ display: 'block', flexShrink: 0 }}>
          <path d="M8 11a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" fill={c.text} />
          <path d="M8 5c2.2 0 4.2.9 5.6 2.3l-1.4 1.4A6 6 0 008 7c-1.5 0-2.9.6-3.9 1.5L2.7 7C4.4 5.3 6.1 4.4 8 4.4z" fill={c.text} />
          <path d="M8 2c3.3 0 6.3 1.3 8.5 3.5l-1.4 1.4C12.7 5.2 10.4 4 8 4S3.3 5.2 1.9 6.9L.5 5.5C2.7 3.3 5.2 2 8 2z" fill={c.text} />
        </svg>
        <svg width={25} height={12} viewBox="0 0 25 12" fill="none" preserveAspectRatio="xMidYMid meet" style={{ display: 'block', flexShrink: 0 }}>
          <rect x="0.5" y="1" width="21" height="10" rx="2.5" stroke={c.text} strokeWidth="1.5" fill="none" />
          <rect x="22" y="4" width="2" height="4" rx="0.5" fill={c.text} />
          <rect x="2" y="3" width="17" height="6" rx="1" fill={c.text} />
        </svg>
      </div>
    </div>
  );
};

const DynamicIsland: React.FC = () => (
  <div
    className="absolute left-1/2 z-[51] bg-black rounded-full"
    style={{ top: 11, transform: 'translateX(-50%)', width: 126, height: 37 }}
  />
);

const HomeIndicator: React.FC = () => (
  <div
    className="absolute left-1/2 z-50 bg-white rounded-full"
    style={{ bottom: 8, transform: 'translateX(-50%)', width: 140, height: 5, opacity: 0.5 }}
  />
);

const FRAME_RADIUS = 58;
const SCREEN_RADIUS = 46;
const FRAME_PAD = 12;

const IPhoneFrame: React.FC<IPhoneFrameProps> = ({ children, showFrame, statusBarStyle = 'dark' }) => {
  const screen = (
    <div
      className="relative bg-black overflow-hidden"
      style={{ width: SCREEN_W, height: SCREEN_H, borderRadius: showFrame ? SCREEN_RADIUS : 22 }}
    >
      <StatusBar style={statusBarStyle} />
      <DynamicIsland />
      {children}
      <HomeIndicator />
    </div>
  );

  if (!showFrame) return screen;

  const totalW = SCREEN_W + FRAME_PAD * 2;
  const totalH = SCREEN_H + FRAME_PAD * 2;

  return (
    <div className="relative" style={{ width: totalW, height: totalH }}>
      {/* Outer bezel with titanium-inspired gradient */}
      <div
        className="absolute inset-0"
        style={{
          borderRadius: FRAME_RADIUS,
          background: 'linear-gradient(145deg, #3a3a3c 0%, #1c1c1e 40%, #2c2c2e 60%, #1c1c1e 100%)',
          boxShadow: [
            'inset 0 1px 0 rgba(255,255,255,0.08)',
            'inset 0 -1px 0 rgba(0,0,0,0.3)',
            '0 0 0 1px rgba(255,255,255,0.06)',
            '0 2px 8px rgba(0,0,0,0.4)',
            '0 12px 40px rgba(0,0,0,0.5)',
            '0 30px 80px rgba(0,0,0,0.35)',
          ].join(', '),
        }}
      />

      {/* Subtle inner edge highlight */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: 1,
          left: 1,
          right: 1,
          bottom: 1,
          borderRadius: FRAME_RADIUS - 1,
          border: '1px solid rgba(255,255,255,0.04)',
        }}
      />

      {/* Side buttons — left: silent + volume */}
      <div
        className="absolute"
        style={{
          left: -2,
          top: 142,
          width: 3,
          height: 28,
          borderRadius: '2px 0 0 2px',
          background: 'linear-gradient(to bottom, #3a3a3c, #2c2c2e)',
          boxShadow: '-1px 0 2px rgba(0,0,0,0.3)',
        }}
      />
      <div
        className="absolute"
        style={{
          left: -2,
          top: 200,
          width: 3,
          height: 56,
          borderRadius: '2px 0 0 2px',
          background: 'linear-gradient(to bottom, #3a3a3c, #2c2c2e)',
          boxShadow: '-1px 0 2px rgba(0,0,0,0.3)',
        }}
      />
      <div
        className="absolute"
        style={{
          left: -2,
          top: 266,
          width: 3,
          height: 56,
          borderRadius: '2px 0 0 2px',
          background: 'linear-gradient(to bottom, #3a3a3c, #2c2c2e)',
          boxShadow: '-1px 0 2px rgba(0,0,0,0.3)',
        }}
      />

      {/* Side button — right: power */}
      <div
        className="absolute"
        style={{
          right: -2,
          top: 220,
          width: 3,
          height: 76,
          borderRadius: '0 2px 2px 0',
          background: 'linear-gradient(to bottom, #3a3a3c, #2c2c2e)',
          boxShadow: '1px 0 2px rgba(0,0,0,0.3)',
        }}
      />

      {/* Screen */}
      <div className="absolute" style={{ top: FRAME_PAD, left: FRAME_PAD }}>
        {screen}
      </div>
    </div>
  );
};

export default IPhoneFrame;
