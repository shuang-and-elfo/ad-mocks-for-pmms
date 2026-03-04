export interface DominoTile {
  productName: string;
  price: string;
  image: string | null;
}

export type FormatType = 'snap-ad' | 'domino' | 'app-install' | 'sponsored-snap' | 'sponsored-ar';
export type PreviewMode = 'single' | 'grid';

export type AttachmentType = 'tappable-card' | 'poll-sticker' | 'qa-sticker' | 'sticker-cta' | 'caption-cta';

export type AppInstallAttachmentType = 'sku-overlay' | 'tappable-card';

export interface MockConfig {
  brandName: string;
  brandTagline: string;
  brandLogo: string | null;
  brandLogoBg: string;
  formatType: FormatType;
  attachmentType: AttachmentType;
  appInstallAttachmentType: AppInstallAttachmentType;
  surface: 'story' | 'spotlight';
  ctaText: string;
  showEndCard: boolean;
  includeIPhoneFrame: boolean;
  creativeImage: string | null;
  url: string;
  dominoTileCount: 1 | 3 | 4;
  /** 4-tile domino layout (v2 only) */
  dominoFourTileLayout: 'v2';
  dominoTiles: DominoTile[];
  dominoBackground: string | null;
  appName: string;
  appSubtitle: string;
  appIcon: string | null;
  appPrice: string;
  appRating: string;
  pollQuestion: string;
  pollEmoji1: string;
  pollEmoji2: string;
  qaQuestion: string;
  qaOptions: string[];
}

export interface GridPreset {
  id: string;
  label: string;
  formatType: FormatType;
  overrides?: Partial<MockConfig>;
}

export const DEFAULT_CONFIG: MockConfig = {
  brandName: 'Brand Name',
  brandTagline: 'You gotta see this 👀',
  brandLogo: null,
  brandLogoBg: '#9ca3af',
  formatType: 'snap-ad',
  attachmentType: 'tappable-card',
  appInstallAttachmentType: 'sku-overlay',
  surface: 'story',
  ctaText: 'Shop Now',
  showEndCard: false,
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
  pollQuestion: 'Yes or No?',
  pollEmoji1: '👍',
  pollEmoji2: '👎',
  qaQuestion: 'Yes or No?',
  qaOptions: ['👍', '👎', '🤷'],
};
