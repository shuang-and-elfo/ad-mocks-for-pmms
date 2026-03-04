import { DEFAULT_CONFIG, GridPreset, MockConfig } from '../types';

export const GRID_FORMATS: GridPreset[] = [
  { id: 'snap_ad_story', label: 'Snap Ad (Story)', formatType: 'snap-ad', overrides: { surface: 'story', attachmentType: 'caption-cta', showEndCard: false } },
  { id: 'snap_ad_spotlight', label: 'Snap Ad (Spotlight)', formatType: 'snap-ad', overrides: { surface: 'spotlight', attachmentType: 'caption-cta', showEndCard: false } },
  { id: 'sponsored_snap_story', label: 'Sponsored Snap (Story)', formatType: 'sponsored-snap', overrides: { surface: 'story' } },
  { id: 'sponsored_snap_spotlight', label: 'Sponsored Snap (Spotlight)', formatType: 'sponsored-snap', overrides: { surface: 'spotlight' } },

  { id: 'domino_1_story', label: 'Domino (1, Story)', formatType: 'domino', overrides: { surface: 'story', dominoTileCount: 1, attachmentType: 'tappable-card' } },
  { id: 'domino_3_story', label: 'Domino (3, Story)', formatType: 'domino', overrides: { surface: 'story', dominoTileCount: 3, attachmentType: 'tappable-card' } },
  { id: 'domino_4_story', label: 'Domino (4, Story)', formatType: 'domino', overrides: { surface: 'story', dominoTileCount: 4, dominoFourTileLayout: 'v2', attachmentType: 'tappable-card' } },
  { id: 'domino_1_spotlight', label: 'Domino (1, Spotlight)', formatType: 'domino', overrides: { surface: 'spotlight', dominoTileCount: 1, attachmentType: 'tappable-card' } },
  { id: 'domino_3_spotlight', label: 'Domino (3, Spotlight)', formatType: 'domino', overrides: { surface: 'spotlight', dominoTileCount: 3, attachmentType: 'tappable-card' } },
  { id: 'domino_4_spotlight', label: 'Domino (4, Spotlight)', formatType: 'domino', overrides: { surface: 'spotlight', dominoTileCount: 4, dominoFourTileLayout: 'v2', attachmentType: 'tappable-card' } },

  { id: 'app_install_story', label: 'App Install (Story)', formatType: 'app-install', overrides: { surface: 'story' } },
  { id: 'app_install_spotlight', label: 'App Install (Spotlight)', formatType: 'app-install', overrides: { surface: 'spotlight' } },
  { id: 'snap_ad_poll', label: 'Poll CTA', formatType: 'snap-ad', overrides: { surface: 'story', attachmentType: 'poll-sticker', showEndCard: false } },
  { id: 'snap_ad_endcard', label: 'End Card', formatType: 'snap-ad', overrides: { surface: 'story', showEndCard: true } },
];

const normalizeForFormat = (config: MockConfig): MockConfig => {
  if (config.formatType === 'sponsored-ar' && config.surface !== 'story') {
    return { ...config, surface: 'story' };
  }
  if (config.formatType === 'domino') {
    const minTiles = config.dominoTileCount;
    const paddedTiles = Array.from({ length: minTiles }, (_, i) => config.dominoTiles[i] ?? DEFAULT_CONFIG.dominoTiles[0]);
    return { ...config, dominoTiles: paddedTiles };
  }
  return config;
};

export function buildTileState(base: MockConfig, preset: GridPreset): MockConfig {
  const merged: MockConfig = {
    ...base,
    formatType: preset.formatType,
    ...(preset.overrides ?? {}),
  };
  return normalizeForFormat(merged);
}
