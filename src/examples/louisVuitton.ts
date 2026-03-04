import { MockConfig } from '../types';

const BASE = '/examples/louis-vuitton';

/**
 * Louis Vuitton example: logo, hero creative, 4 products (handbags & accessories).
 * Use "Quick fill: Louis Vuitton" to load this config.
 */
export function getLouisVuittonExampleConfig(): MockConfig {
  return {
    brandName: 'Louis Vuitton',
    brandTagline: 'Where to next? 🌍',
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
    url: 'louisvuitton.com',
    dominoTileCount: 4,
    dominoFourTileLayout: 'v2',
    dominoTiles: [
      { productName: 'Twist MM Flap Bag', price: '$3,250', image: `${BASE}/product1.jpg` },
      { productName: 'Monogram Speedy 30', price: '$1,580', image: `${BASE}/product2.jpg` },
      { productName: 'Monogram Key Pouch', price: '$725', image: `${BASE}/product3.jpg` },
      { productName: 'Pochette Félicie', price: '$1,850', image: `${BASE}/product4.jpg` },
    ],
    dominoBackground: null,
    appName: 'Louis Vuitton',
    appSubtitle: 'Where to next? 🌍',
    appIcon: null,
    appPrice: 'Free',
    appRating: '938k Ratings',
    pollQuestion: 'Would you carry this? 👜',
    pollEmoji1: '😍',
    pollEmoji2: '😬',
    qaQuestion: "What's your LV essential? ✨",
    qaOptions: ['👜', '🧳', '👛'],
  };
}
