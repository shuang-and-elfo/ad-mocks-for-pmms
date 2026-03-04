import { MockConfig } from '../types';

const BASE = '/examples/nike';

/**
 * Nike example: logo + 4 product images with tagline, product names, and prices.
 * Use "Quick fill: Nike" to load this config.
 */
export function getNikeExampleConfig(): MockConfig {
  return {
    brandName: 'Nike',
    brandTagline: 'Just do it. No cap. 👟',
    brandLogo: `${BASE}/logo.png`,
    brandLogoBg: '#000000',
    formatType: 'snap-ad',
    attachmentType: 'tappable-card',
    appInstallAttachmentType: 'sku-overlay',
    surface: 'story',
    ctaText: 'Shop Now',
    showEndCard: false,
    includeIPhoneFrame: true,
    creativeImage: `${BASE}/hero.jpg`,
    url: 'nike.com',
    dominoTileCount: 4,
    dominoFourTileLayout: 'v2',
    dominoTiles: [
      { productName: 'Nike Pro Dynamic Crop Top', price: '$65', image: `${BASE}/product1.jpg` },
      { productName: 'Nike Bliss Strappy Sports Bra', price: '$55', image: `${BASE}/product2.jpg` },
      { productName: 'Nike Pro Training Bra', price: '$55', image: `${BASE}/product3.jpg` },
      { productName: 'Nike Pro Breathable Tank', price: '$60', image: `${BASE}/product4.jpg` },
    ],
    dominoBackground: null,
    appName: 'Nike',
    appSubtitle: 'Just do it. No cap. 👟',
    appIcon: null,
    appPrice: 'Free',
    appRating: '938k Ratings',
    pollQuestion: 'Would you rock these? 👟',
    pollEmoji1: '🔥',
    pollEmoji2: '🙅',
    qaQuestion: 'Which drop are you copping? 🛒',
    qaOptions: ['👟', '🏀', '🧢'],
  };
}
