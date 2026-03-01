import React from 'react';
import { MockConfig } from '../../types';
import { getImageUrl } from '../../utils/imageUrl';
import { STATUS_BAR_H } from '../IPhoneFrame';

interface ChatFeedFrameProps {
  config: MockConfig;
  onAdThumbnailTap?: () => void;
}

const CHAT_HEADER_H = 56;
const CHAT_NAV_BAR_H = 92;
const CHAT_NAV_CONTENT_H = 70;
const CHAT_ROW_HEIGHT = 66;
const CHAT_PADDING_LEFT = 16;
const AVATAR_SIZE = 48;
const CHAT_HEADER_ICON_SIZE = 40;
const CHAT_HEADER_GAP = 8;
const CHAT_HEADER_PADDING_X = 12;
const CHAT_HEADER_RADIUS = 20;
const AD_THUMB_SIZE = 53;
const PURPLE_BORDER = '#B428FB';
const STATUS_ICON_SIZE = 16;
const RIGHT_ICON_SIZE = 24;

/* ── Static chat row data ── */

interface ChatRowData {
  name: string;
  avatar: string;
  statusIcon: 'received' | 'chat' | 'delivered';
  statusText: string;
  time: string;
  emoji?: string;
  nameSuffix?: string;
  hasPurpleBorder?: boolean;
  rightIcon?: 'camera' | 'share';
}

const ROWS_ABOVE: ChatRowData[] = [
  { name: 'Brigette Wicks', avatar: '/icons/chat-feed/avatars/brigette.png', statusIcon: 'received', statusText: 'Received', time: '1m', emoji: '💖' },
  { name: 'Jay Kranada', avatar: '/icons/chat-feed/avatars/jay.png', statusIcon: 'received', statusText: 'Received', time: '1m', nameSuffix: ' 🐸' },
  { name: 'Breakfast Club', avatar: '/icons/chat-feed/avatars/breakfast-club.png', statusIcon: 'chat', statusText: 'Chat from Adam', time: '4m' },
];

const ROWS_BELOW: ChatRowData[] = [
  { name: 'Suzie Freeman', avatar: '/icons/chat-feed/avatars/suzie.png', statusIcon: 'received', statusText: 'Received', time: '8m', emoji: '😏' },
  { name: 'Piano Enthusiasts', avatar: '/icons/chat-feed/avatars/piano.png', statusIcon: 'delivered', statusText: 'Opened', time: '14m' },
  { name: 'Alex McQueen', avatar: '/icons/chat-feed/avatars/alex.png', statusIcon: 'received', statusText: 'Received', time: '1h', hasPurpleBorder: true },
  { name: 'Brian Wu', avatar: '/icons/chat-feed/avatars/brian.png', statusIcon: 'received', statusText: 'Received', time: '2h' },
  { name: 'Chris', avatar: '/icons/chat-feed/avatars/sarah.png', statusIcon: 'received', statusText: 'Received', time: '2h' },
];

const STATUS_ICON_MAP: Record<string, string> = {
  received: '/icons/chat-feed/status-received.png',
  chat: '/icons/chat-feed/status-chat.png',
  delivered: '/icons/chat-feed/status-delivered.png',
};

const STATUS_TEXT_COLOR = '#656D78';
const TIMESTAMP_COLOR = '#9A9FA7';


/* ── Single chat row ── */
const ChatRow: React.FC<{ row: ChatRowData }> = ({ row }) => (
  <div
    className="flex-shrink-0 flex items-center bg-white"
    style={{ height: CHAT_ROW_HEIGHT, paddingLeft: CHAT_PADDING_LEFT, paddingRight: 12 }}
  >
    {/* Avatar */}
    <div className="flex-shrink-0 relative" style={{ width: row.hasPurpleBorder ? AD_THUMB_SIZE : AVATAR_SIZE, height: row.hasPurpleBorder ? AD_THUMB_SIZE : AVATAR_SIZE, marginRight: 12 }}>
      {row.hasPurpleBorder ? (
        <div
          className="rounded-full overflow-hidden"
          style={{ width: AD_THUMB_SIZE, height: AD_THUMB_SIZE, padding: 3, backgroundColor: PURPLE_BORDER, boxSizing: 'border-box' }}
        >
          <div
            className="w-full h-full rounded-full overflow-hidden"
            style={{ padding: 2, backgroundColor: '#fff', boxSizing: 'border-box' }}
          >
            <img src={getImageUrl(row.avatar)!} alt="" className="w-full h-full rounded-full object-cover" style={{ display: 'block' }} />
          </div>
        </div>
      ) : (
        <div
          className="rounded-full overflow-hidden"
          style={{ width: AVATAR_SIZE, height: AVATAR_SIZE, backgroundColor: '#F2F2F2' }}
        >
          <img src={getImageUrl(row.avatar)!} alt="" className="w-full h-full object-cover" style={{ display: 'block' }} />
        </div>
      )}
      {row.emoji && (
        <span
          className="absolute"
          style={{ bottom: 0, left: -2, fontSize: 14, lineHeight: 1 }}
        >
          {row.emoji}
        </span>
      )}
    </div>

    {/* Text */}
    <div className="flex-1 min-w-0">
      <div className="truncate" style={{ fontSize: 16, fontWeight: 500, color: '#16191C', lineHeight: '20px' }}>
        {row.name}{row.nameSuffix ?? ''}
      </div>
      <div className="flex items-center" style={{ gap: 4, marginTop: 1 }}>
        <img
          src={getImageUrl(STATUS_ICON_MAP[row.statusIcon])!}
          alt=""
          width={STATUS_ICON_SIZE}
          height={STATUS_ICON_SIZE}
          className="flex-shrink-0 object-contain"
          style={{ display: 'block' }}
        />
        <span style={{ fontSize: 13, fontWeight: 500, color: STATUS_TEXT_COLOR }}>
          {row.statusText}
        </span>
        <span style={{ fontSize: 13, color: TIMESTAMP_COLOR }}>{row.time}</span>
      </div>
    </div>

    {/* Camera icon */}
    <div className="flex-shrink-0 flex items-center justify-center" style={{ width: 36, height: 36 }}>
      <img src={getImageUrl('/icons/chat-feed/camera.png')!} alt="" width={RIGHT_ICON_SIZE} height={RIGHT_ICON_SIZE} className="object-contain" style={{ display: 'block' }} />
    </div>
  </div>
);

/* ── Ad row ── */
const ChatAdRow: React.FC<{ config: MockConfig; onAdThumbnailTap?: () => void }> = ({ config, onAdThumbnailTap }) => {
  const thumbnail = (
    <div
      className="flex-shrink-0 rounded-full overflow-hidden"
      style={{ width: AD_THUMB_SIZE, height: AD_THUMB_SIZE, padding: 3, backgroundColor: PURPLE_BORDER, boxSizing: 'border-box' }}
    >
      <div
        className="w-full h-full rounded-full overflow-hidden"
        style={{ padding: 2, backgroundColor: '#fff', boxSizing: 'border-box' }}
      >
        {getImageUrl(config.creativeImage) ? (
          <img src={getImageUrl(config.creativeImage)!} alt="" className="w-full h-full rounded-full object-cover" style={{ display: 'block' }} />
        ) : (
          <div className="w-full h-full rounded-full bg-gray-200" />
        )}
      </div>
    </div>
  );

  return (
    <div
      className="flex-shrink-0 flex items-center bg-white"
      style={{ height: CHAT_ROW_HEIGHT, paddingLeft: CHAT_PADDING_LEFT - 2, paddingRight: 12 }}
    >
      {onAdThumbnailTap ? (
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); onAdThumbnailTap(); }}
          className="flex-shrink-0 rounded-full p-0 border-0 cursor-pointer bg-transparent"
          style={{ width: AD_THUMB_SIZE, height: AD_THUMB_SIZE, marginRight: 12 }}
          aria-label="View story"
        >
          {thumbnail}
        </button>
      ) : (
        <div style={{ marginRight: 12 }}>{thumbnail}</div>
      )}

      <div className="flex-1 min-w-0">
        <div style={{ fontSize: 15, fontWeight: 600, color: '#16191C', lineHeight: '20px' }}>
          {config.brandName}
          <span style={{ fontSize: 14, color: '#9A9FA7', fontWeight: 600 }}> · Ad</span>
        </div>
        <div className="flex items-center" style={{ gap: 4, marginTop: 1 }}>
          <img src={getImageUrl('/icons/status-icon.png')!} alt="" width={STATUS_ICON_SIZE} height={STATUS_ICON_SIZE} className="flex-shrink-0 object-contain" style={{ display: 'block' }} />
          <span style={{ fontSize: 13, fontWeight: 600, color: '#656D78' }}>{config.brandTagline}</span>
        </div>
      </div>

      {/* External link icon */}
      <div className="flex-shrink-0 flex items-center justify-center" style={{ width: 36, height: 36 }}>
        <img src={getImageUrl('/icons/chat-feed/external-link.png')!} alt="" width={RIGHT_ICON_SIZE} height={RIGHT_ICON_SIZE} className="object-contain" style={{ display: 'block' }} />
      </div>
    </div>
  );
};

const DELIVERED_ROW: ChatRowData = {
  name: 'Jessica Martinez',
  avatar: '/icons/chat-feed/avatars/delivered-emoji.png',
  statusIcon: 'delivered',
  statusText: 'Delivered',
  time: '5m',
  emoji: '😏',
};

/* ── Header ── */
const ChatFeedHeader: React.FC = () => (
  <div
    className="absolute left-0 right-0 z-20 flex items-center bg-white"
    style={{
      top: STATUS_BAR_H,
      height: CHAT_HEADER_H,
      paddingLeft: CHAT_HEADER_PADDING_X,
      paddingRight: CHAT_HEADER_PADDING_X,
      gap: CHAT_HEADER_GAP,
      borderTopLeftRadius: CHAT_HEADER_RADIUS,
      borderTopRightRadius: CHAT_HEADER_RADIUS,
    }}
  >
    <img src={getImageUrl('/icons/chat-feed-header/avatar.png')!} alt="" width={CHAT_HEADER_ICON_SIZE} height={CHAT_HEADER_ICON_SIZE} className="flex-shrink-0 rounded-full object-cover" style={{ display: 'block' }} />
    <img src={getImageUrl('/icons/chat-feed-header/search.png')!} alt="" width={CHAT_HEADER_ICON_SIZE} height={CHAT_HEADER_ICON_SIZE} className="flex-shrink-0 rounded-full object-contain" style={{ display: 'block' }} />
    <div className="flex-1 min-w-0 flex items-center justify-center">
      <span style={{ fontSize: 18, fontWeight: 600, color: '#000' }}>Snapchat</span>
    </div>
    <div className="flex items-center flex-shrink-0" style={{ gap: CHAT_HEADER_GAP }}>
      <img src={getImageUrl('/icons/chat-feed-header/add-person.png')!} alt="" width={CHAT_HEADER_ICON_SIZE} height={CHAT_HEADER_ICON_SIZE} className="rounded-full object-contain" style={{ display: 'block' }} />
      <img src={getImageUrl('/icons/chat-feed-header/more.png')!} alt="" width={CHAT_HEADER_ICON_SIZE} height={CHAT_HEADER_ICON_SIZE} className="rounded-full object-contain" style={{ display: 'block' }} />
    </div>
  </div>
);

/* ── Nav bar ── */
const ChatNavBar: React.FC = () => (
  <div
    className="absolute bottom-0 left-0 right-0 z-20 flex items-end justify-center bg-white"
    style={{ height: CHAT_NAV_BAR_H, paddingBottom: 22, borderTop: '1px solid #e8e8e8' }}
  >
    <div className="flex items-center justify-center" style={{ height: CHAT_NAV_CONTENT_H }}>
      <img src={getImageUrl('/icons/chat-feed/nav-bar.png')!} alt="" className="max-w-full max-h-full object-contain object-center" style={{ width: 361 }} />
    </div>
  </div>
);

/* ── Main frame ── */
const ChatFeedFrame: React.FC<ChatFeedFrameProps> = ({ config, onAdThumbnailTap }) => {
  const contentTop = STATUS_BAR_H + CHAT_HEADER_H;
  const contentBottom = CHAT_NAV_BAR_H;

  return (
    <div className="absolute inset-0 bg-white">
      <ChatFeedHeader />

      <div
        className="absolute left-0 right-0 flex flex-col overflow-hidden"
        style={{ top: contentTop, bottom: contentBottom }}
      >
        {/* Rows above the ad */}
        {ROWS_ABOVE.map((row) => (
          <ChatRow key={row.name} row={row} />
        ))}

        {/* Ad row */}
        <ChatAdRow config={config} onAdThumbnailTap={onAdThumbnailTap} />
        <ChatRow row={DELIVERED_ROW} />

        {/* Rows below the ad */}
        {ROWS_BELOW.map((row) => (
          <ChatRow key={row.name} row={row} />
        ))}
      </div>

      <ChatNavBar />
    </div>
  );
};

export default ChatFeedFrame;
