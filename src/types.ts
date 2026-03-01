export interface DominoTile {
  productName: string;
  price: string;
  image: string | null;
}

export type FormatType = 'snap-ad' | 'domino' | 'app-install' | 'sponsored-snap';

export interface MockConfig {
  brandName: string;
  brandTagline: string;
  brandLogo: string | null;
  brandLogoBg: string;
  formatType: FormatType;
  surface: 'story' | 'spotlight';
  ctaText: string;
  includeIPhoneFrame: boolean;
  creativeImage: string | null;
  url: string;
  dominoTileCount: 1 | 3 | 4;
  /** When dominoTileCount === 4: 'v2' = flush edges, 195×238 tiles, 2px gap, 16px below header; 'v1' = original layout */
  dominoFourTileLayout: 'v1' | 'v2';
  dominoTiles: DominoTile[];
  dominoBackground: string | null;
  appName: string;
  appSubtitle: string;
  appIcon: string | null;
  appPrice: string;
  appRating: string;
}

export const DEFAULT_CONFIG: MockConfig = {
  brandName: 'Brand Name',
  brandTagline: 'You gotta see this 👀',
  brandLogo: null,
  brandLogoBg: '#9ca3af',
  formatType: 'snap-ad',
  surface: 'story',
  ctaText: 'Shop Now',
  includeIPhoneFrame: true,
  creativeImage: null,
  url: 'example.com',
  dominoTileCount: 1,
  dominoFourTileLayout: 'v2',
  dominoTiles: [
    { productName: 'Product Name', price: '$99.99', image: null },
  ],
  dominoBackground: null,
  appName: 'Brand Name',
  appSubtitle: 'Worth the tap',
  appIcon: null,
  appPrice: 'Free',
  appRating: '938k Ratings',
};
