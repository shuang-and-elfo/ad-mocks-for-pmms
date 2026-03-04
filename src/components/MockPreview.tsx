import React from 'react';
import { MockConfig } from '../types';
import IPhoneFrame from './IPhoneFrame';
import SnapAdMock from './mock/SnapAdMock';
import DominoMock from './mock/DominoMock';
import AppInstallMock from './mock/AppInstallMock';
import SponsoredSnapMock from './mock/SponsoredSnapMock';
import SponsoredARMock from './mock/SponsoredARMock';
import ChatFeedFrame from './mock/ChatFeedFrame';

interface MockPreviewProps {
  config: MockConfig;
  storySegment?: number;
  sponsoredFrameIndex?: number;
  onSponsoredAdThumbnailTap?: () => void;
}

const MockPreview: React.FC<MockPreviewProps> = ({
  config,
  storySegment = 0,
  sponsoredFrameIndex = 0,
  onSponsoredAdThumbnailTap,
}) => {
  const renderMock = () => {
    switch (config.formatType) {
      case 'snap-ad':
        return <SnapAdMock config={config} storySegment={storySegment} />;
      case 'domino':
        return <DominoMock config={config} storySegment={storySegment} />;
      case 'app-install':
        return <AppInstallMock config={config} storySegment={storySegment} />;
      case 'sponsored-snap':
        return sponsoredFrameIndex === 0 ? (
          <ChatFeedFrame config={config} onAdThumbnailTap={onSponsoredAdThumbnailTap} />
        ) : (
          <SponsoredSnapMock config={config} storySegment={storySegment} />
        );
      case 'sponsored-ar':
        return <SponsoredARMock config={config} storySegment={storySegment} />;
      default:
        return <SnapAdMock config={config} storySegment={storySegment} />;
    }
  };

  return (
    <IPhoneFrame
      showFrame={config.includeIPhoneFrame}
      statusBarStyle={config.formatType === 'sponsored-snap' && sponsoredFrameIndex === 0 ? 'light' : 'dark'}
    >
      {renderMock()}
    </IPhoneFrame>
  );
};

export default MockPreview;
