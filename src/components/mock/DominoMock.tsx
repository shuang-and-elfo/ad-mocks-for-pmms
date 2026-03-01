import React from 'react';
import { MockConfig } from '../../types';
import { getImageUrl } from '../../utils/imageUrl';
import StoryChrome from './StoryChrome';
import SpotlightChrome from './SpotlightChrome';
import ProductCard from './ProductCard';

interface DominoMockProps {
  config: MockConfig;
}

const FALLBACK_TILE = { productName: 'Product Name', price: '$99.99', image: null };

const BackgroundArea: React.FC<{ image: string | null; firstTileImage: string | null; surface: 'story' | 'spotlight' }> = ({ image, firstTileImage, surface }) => (
  <div className="absolute inset-0">
    {image ? (
      <img src={image} alt="" className="w-full h-full object-cover" />
    ) : firstTileImage ? (
      <img
        src={firstTileImage} alt=""
        className="w-full h-full object-cover"
        style={{ transform: 'scale(4)', filter: 'blur(40px)' }}
      />
    ) : (
      <div className="w-full h-full bg-gradient-to-b from-gray-500 via-gray-600 to-gray-800" />
    )}
    {surface === 'story' ? (
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(160,160,160,0.25) 0%, rgba(190,190,190,0.40) 50%, rgba(220,220,220,0.60) 100%)',
        }}
      />
    ) : (
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/50" />
    )}
  </div>
);

const SPOTLIGHT_TILE_Y = 124;

const TileContainer: React.FC<{ isSpotlight: boolean; children: React.ReactNode }> = ({ isSpotlight, children }) => (
  <div
    className="absolute inset-0 z-20 flex justify-center"
    style={isSpotlight ? { paddingTop: SPOTLIGHT_TILE_Y } : { display: 'flex', alignItems: 'center' }}
  >
    {children}
  </div>
);

const SingleTileLayout: React.FC<{ config: MockConfig; isSpotlight: boolean }> = ({ config, isSpotlight }) => (
  <TileContainer isSpotlight={isSpotlight}>
    <div style={{ width: 321, height: 383 }}>
      <ProductCard tile={config.dominoTiles[0]} className="w-full h-full" />
    </div>
  </TileContainer>
);

const ThreeTileLayout: React.FC<{ config: MockConfig; isSpotlight: boolean }> = ({ config, isSpotlight }) => {
  const tiles = config.dominoTiles;
  const topH = Math.round((478 - 12) * 0.58);
  const bottomH = 478 - 12 - topH;
  const tileW = (344 - 12) / 2;
  return (
    <TileContainer isSpotlight={isSpotlight}>
      <div style={{ width: 344, height: 478 }} className="flex flex-col">
        <div style={{ height: topH, marginBottom: 12 }}>
          <ProductCard tile={tiles[0]} className="w-full h-full" />
        </div>
        <div className="flex" style={{ height: bottomH, gap: 12 }}>
          <div style={{ width: tileW }}>
            <ProductCard tile={tiles[1] || FALLBACK_TILE} className="w-full h-full" />
          </div>
          <div style={{ width: tileW }}>
            <ProductCard tile={tiles[2] || FALLBACK_TILE} className="w-full h-full" />
          </div>
        </div>
      </div>
    </TileContainer>
  );
};

/** V1: original staggered 2x2 with fixed widths and margins */
const FourTileLayoutV1: React.FC<{ config: MockConfig; isSpotlight: boolean }> = ({ config, isSpotlight }) => {
  const tiles = config.dominoTiles;
  return (
    <TileContainer isSpotlight={isSpotlight}>
      <div style={{ width: 344, height: 458 }} className="flex">
        <div className="flex flex-col" style={{ width: 166, marginRight: 12, gap: 12 }}>
          <div style={{ height: 212 }}>
            <ProductCard tile={tiles[0]} className="w-full h-full" />
          </div>
          <div style={{ height: 212 }}>
            <ProductCard tile={tiles[2] || FALLBACK_TILE} className="w-full h-full" />
          </div>
        </div>
        <div className="flex flex-col" style={{ width: 166, gap: 12, marginTop: 22 }}>
          <div style={{ height: 212 }}>
            <ProductCard tile={tiles[1] || FALLBACK_TILE} className="w-full h-full" />
          </div>
          <div style={{ height: 212 }}>
            <ProductCard tile={tiles[3] || FALLBACK_TILE} className="w-full h-full" />
          </div>
        </div>
      </div>
    </TileContainer>
  );
};

/** V2: flush to edges, 195×238 tile design size, 2px spacing, 16px below header */
const FOUR_TILE_V2_GAP = 2;
const FOUR_TILE_V2_TILE_H = 238;
const FOUR_TILE_V2_BELOW_HEADER = 66;

const FourTileLayoutV2: React.FC<{ config: MockConfig; isSpotlight: boolean }> = ({ config, isSpotlight }) => {
  const tiles = config.dominoTiles;
  const gridHeight = FOUR_TILE_V2_TILE_H * 2 + FOUR_TILE_V2_GAP;
  return (
    <TileContainer isSpotlight={isSpotlight}>
      <div
        className="w-full flex flex-col"
        style={{ paddingTop: FOUR_TILE_V2_BELOW_HEADER, alignSelf: 'flex-start' }}
      >
        <div
          className="w-full"
          style={{
            height: gridHeight,
            display: 'grid',
            gridTemplateColumns: `1fr ${FOUR_TILE_V2_GAP}px 1fr`,
            gridTemplateRows: `${FOUR_TILE_V2_TILE_H}px ${FOUR_TILE_V2_GAP}px ${FOUR_TILE_V2_TILE_H}px`,
            gap: 0,
          }}
        >
          <div style={{ gridColumn: 1, gridRow: 1 }}>
            <ProductCard tile={tiles[0]} className="w-full h-full" style={{ borderRadius: 0 }} />
          </div>
          <div style={{ gridColumn: 3, gridRow: 1 }}>
            <ProductCard tile={tiles[1] || FALLBACK_TILE} className="w-full h-full" style={{ borderRadius: 0 }} />
          </div>
          <div style={{ gridColumn: 1, gridRow: 3 }}>
            <ProductCard tile={tiles[2] || FALLBACK_TILE} className="w-full h-full" style={{ borderRadius: 0 }} />
          </div>
          <div style={{ gridColumn: 3, gridRow: 3 }}>
            <ProductCard tile={tiles[3] || FALLBACK_TILE} className="w-full h-full" style={{ borderRadius: 0 }} />
          </div>
        </div>
      </div>
    </TileContainer>
  );
};

const TileLayout: React.FC<{ config: MockConfig; isSpotlight: boolean }> = ({ config, isSpotlight }) => {
  switch (config.dominoTileCount) {
    case 1: return <SingleTileLayout config={config} isSpotlight={isSpotlight} />;
    case 3: return <ThreeTileLayout config={config} isSpotlight={isSpotlight} />;
    case 4:
      return config.dominoFourTileLayout === 'v2' ? (
        <FourTileLayoutV2 config={config} isSpotlight={isSpotlight} />
      ) : (
        <FourTileLayoutV1 config={config} isSpotlight={isSpotlight} />
      );
    default: return <SingleTileLayout config={config} isSpotlight={isSpotlight} />;
  }
};

const DominoMock: React.FC<DominoMockProps> = ({ config }) => {
  const isSpotlight = config.surface === 'spotlight';

  const content = (
    <>
      <BackgroundArea image={getImageUrl(config.dominoBackground)} firstTileImage={getImageUrl(config.dominoTiles[0]?.image ?? null)} surface={config.surface} />
      <TileLayout config={config} isSpotlight={isSpotlight} />
    </>
  );

  if (isSpotlight) {
    return (
      <SpotlightChrome config={config} showCTA={false}>
        {content}
      </SpotlightChrome>
    );
  }

  return (
    <StoryChrome config={config} showBottomCard={false}>
      {content}
    </StoryChrome>
  );
};

export default DominoMock;
