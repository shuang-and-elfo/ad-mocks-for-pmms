import React, { useCallback } from 'react';
import { MockConfig, DominoTile, FormatType, AttachmentType, AppInstallAttachmentType, DEFAULT_CONFIG } from '../types';
import { getNikeExampleConfig } from '../examples/nike';
import { getLouisVuittonExampleConfig } from '../examples/louisVuitton';
import { getImageUrl } from '../utils/imageUrl';

interface InputPanelProps {
  config: MockConfig;
  onChange: (update: Partial<MockConfig>) => void;
  onLoadExample?: (config: MockConfig, exampleKey?: string | null) => void;
  activeQuickFill?: string | null;
}

const FileUpload: React.FC<{
  label: string;
  value: string | null;
  onUpload: (dataUrl: string) => void;
  onClear: () => void;
  accept?: string;
}> = ({ label, value, onUpload, onClear, accept = 'image/*' }) => {
  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => onUpload(reader.result as string);
      reader.readAsDataURL(file);
    },
    [onUpload],
  );

  return (
    <div>
      <label className="block text-xs font-medium text-gray-400 mb-1">{label}</label>
      {value ? (
        <div className="relative group inline-block">
          <img src={getImageUrl(value) ?? value} alt="" className="max-w-[120px] max-h-20 w-auto h-auto object-contain rounded-lg border border-white/10" />
          <button
            onClick={onClear}
            className="absolute top-1 right-1 w-6 h-6 bg-black/70 rounded-full flex items-center justify-center text-white text-xs opacity-0 group-hover:opacity-100 transition-opacity"
          >
            &times;
          </button>
        </div>
      ) : (
        <label className="flex items-center justify-center h-24 border-2 border-dashed border-white/20 rounded-lg cursor-pointer hover:border-white/40 transition-colors">
          <div className="text-center text-white/40 text-xs">
            <div className="text-lg mb-0.5">+</div>
            Upload
          </div>
          <input type="file" accept={accept} className="hidden" onChange={handleChange} />
        </label>
      )}
    </div>
  );
};

const TextInput: React.FC<{
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}> = ({ label, value, onChange, placeholder }) => (
  <div>
    <label className="block text-xs font-medium text-gray-400 mb-1">{label}</label>
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#FFFC00]/50 transition-colors"
    />
  </div>
);

const FORMAT_OPTIONS: { id: FormatType; label: string }[] = [
  { id: 'snap-ad', label: 'Snap Ad' },
  { id: 'domino', label: 'Domino' },
  { id: 'app-install', label: 'App Install' },
  { id: 'sponsored-snap', label: 'Sponsored Snap' },
];

const QUICK_FILL_EXAMPLES: { key: string; name: string; logo: string; getConfig: () => MockConfig }[] = [
  { key: 'nike', name: 'Nike', logo: '/examples/nike/logo.png', getConfig: getNikeExampleConfig },
  { key: 'louis-vuitton', name: 'Louis Vuitton', logo: '/examples/louis-vuitton/logo.png', getConfig: getLouisVuittonExampleConfig },
];

const ATTACHMENT_OPTIONS: { id: AttachmentType; label: string }[] = [
  { id: 'tappable-card', label: 'Tappable Card' },
  { id: 'poll-sticker', label: 'Poll Sticker' },
  { id: 'qa-sticker', label: 'Q&A Sticker' },
  { id: 'sticker-cta', label: 'Sticker CTA' },
  { id: 'caption-cta', label: 'Caption CTA' },
];

const DOMINO_ATTACHMENT_OPTIONS: { id: AttachmentType; label: string }[] = [
  { id: 'tappable-card', label: 'Tappable Card' },
  { id: 'sticker-cta', label: 'Sticker CTA' },
  { id: 'caption-cta', label: 'Caption CTA' },
];

const APP_INSTALL_ATTACHMENT_OPTIONS: { id: AppInstallAttachmentType; label: string }[] = [
  { id: 'sku-overlay', label: 'SKU Overlay' },
  { id: 'tappable-card', label: 'Tappable Card' },
];

const needsCreative = (f: FormatType) => f === 'snap-ad' || f === 'app-install' || f === 'sponsored-snap' || f === 'sponsored-ar';
const needsCTA = (config: MockConfig) =>
  config.formatType !== 'app-install' ||
  config.appInstallAttachmentType === 'tappable-card';

const InputPanel: React.FC<InputPanelProps> = ({ config, onChange, onLoadExample, activeQuickFill = null }) => {
  const updateTile = useCallback(
    (index: number, update: Partial<DominoTile>) => {
      const newTiles = [...config.dominoTiles];
      newTiles[index] = { ...newTiles[index], ...update };
      onChange({ dominoTiles: newTiles });
    },
    [config.dominoTiles, onChange],
  );

  const handleTileCountChange = useCallback(
    (count: 1 | 3 | 4) => {
      const existing = config.dominoTiles;
      const defaultTile: DominoTile = { productName: 'Product Name', price: '$99.99', image: null };
      if (count <= existing.length) {
        // Reducing or same: keep all tiles so we can restore when expanding again
        onChange({ dominoTileCount: count, dominoTiles: existing });
      } else {
        // Expanding: pad with defaults only for new slots
        const newTiles: DominoTile[] = Array.from({ length: count }, (_, i) => existing[i] ?? defaultTile);
        onChange({ dominoTileCount: count, dominoTiles: newTiles });
      }
    },
    [config.dominoTiles, onChange],
  );

  return (
    <div className="h-full overflow-y-auto p-6 space-y-5">
      <div>
        <h1 className="text-xl font-bold text-white mb-1">Snap Ad Mock Generator</h1>
        <p className="text-xs text-gray-500">Create on-brand ad mocks in under a minute.</p>
      </div>

      {onLoadExample && (
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-gray-300">Quick brand presets</h2>
            <button
              type="button"
              onClick={() => onLoadExample(DEFAULT_CONFIG)}
              className="text-xs font-medium text-white/50 hover:text-white/80 transition-colors shrink-0"
            >
              Clear
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {QUICK_FILL_EXAMPLES.map(({ key, name, logo, getConfig }) => (
              <button
                key={key}
                type="button"
                onClick={() => {
                  if (activeQuickFill === key) {
                    onLoadExample(DEFAULT_CONFIG);
                  } else {
                    onLoadExample(getConfig(), key);
                  }
                }}
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-colors shrink-0 border ${
                  activeQuickFill === key
                    ? 'border-[#FFFC00]/80 bg-transparent text-white'
                    : 'border-transparent bg-white/10 text-white/90 hover:bg-white/20'
                }`}
              >
                <img src={getImageUrl(logo) ?? undefined} alt="" className="w-5 h-5 rounded-full object-contain flex-shrink-0" />
                <span>{name}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="h-px bg-white/10" />

      {/* Brand info */}
      <div className="space-y-3">
        <h2 className="text-sm font-semibold text-gray-300">Brand Info</h2>
        <TextInput label="Brand Name" value={config.brandName} onChange={(v) => onChange({ brandName: v })} />
        <TextInput label="Headline / Tagline" value={config.brandTagline} onChange={(v) => onChange({ brandTagline: v })} placeholder={activeQuickFill ? 'Keep it short & fun' : undefined} />
        <FileUpload
          label="Brand Logo"
          value={config.brandLogo}
          onUpload={(v) => onChange({ brandLogo: v })}
          onClear={() => onChange({ brandLogo: null })}
        />
      </div>

      <div className="h-px bg-white/10" />

      {/* Format + Surface */}
      <div className="space-y-3">
        <h2 className="text-sm font-semibold text-gray-300">Format &amp; Surface</h2>

        <div>
          <label className="block text-xs font-medium text-gray-400 mb-1">Format Type</label>
          <div className="grid grid-cols-2 gap-2">
            {FORMAT_OPTIONS.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => {
                  const update: Partial<MockConfig> = { formatType: id };
                  if ((id === 'sponsored-snap' || id === 'sponsored-ar') && config.surface === 'spotlight') {
                    update.surface = 'story';
                  }
                  if (id === 'domino') {
                    const valid = DOMINO_ATTACHMENT_OPTIONS.map((o) => o.id);
                    if (!valid.includes(config.attachmentType as any)) {
                      update.attachmentType = 'tappable-card';
                    }
                  } else if (id !== 'app-install') {
                    // snap-ad, sponsored-snap, sponsored-ar: all attachment options valid, no reset needed
                  }
                  onChange(update);
                }}
                className={`py-2 rounded-full text-sm font-medium transition-colors border ${
                  config.formatType === id
                    ? 'border-[#FFFC00]/80 bg-transparent text-white'
                    : 'border-transparent bg-white/5 text-white/60 hover:bg-white/10'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <label className="flex items-center gap-2 cursor-pointer group">
          <input
            type="checkbox"
            checked={config.showEndCard}
            onChange={(e) => onChange({ showEndCard: e.target.checked })}
            className="w-4 h-4 rounded border-white/20 bg-white/5 text-[#FFFC00] focus:ring-[#FFFC00]/50 focus:ring-offset-0 accent-[#FFFC00]"
          />
          <span className="text-sm text-white/80 group-hover:text-white transition-colors">
            Add an End Card
          </span>
        </label>

        {config.formatType === 'app-install' ? (
          <div>
            <label className="block text-xs font-medium text-gray-400 mb-1">Attachment Type</label>
            <select
              value={config.appInstallAttachmentType}
              onChange={(e) => onChange({ appInstallAttachmentType: e.target.value as AppInstallAttachmentType })}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[#FFFC00]/50 transition-colors appearance-none cursor-pointer"
              style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='10' height='6' viewBox='0 0 10 6' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%23999' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center' }}
            >
              {APP_INSTALL_ATTACHMENT_OPTIONS.map(({ id, label }) => (
                <option key={id} value={id} className="bg-[#1a1a1a] text-white">
                  {label}
                </option>
              ))}
            </select>
          </div>
        ) : config.formatType === 'sponsored-ar' ? null : (
          <div>
            <label className="block text-xs font-medium text-gray-400 mb-1">Attachment Type</label>
            <select
              value={config.attachmentType}
              onChange={(e) => onChange({ attachmentType: e.target.value as AttachmentType })}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[#FFFC00]/50 transition-colors appearance-none cursor-pointer"
              style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='10' height='6' viewBox='0 0 10 6' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%23999' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center' }}
            >
              {(config.formatType === 'domino' ? DOMINO_ATTACHMENT_OPTIONS : ATTACHMENT_OPTIONS).map(({ id, label }) => (
                <option key={id} value={id} className="bg-[#1a1a1a] text-white">
                  {label}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Poll Sticker options */}
        {config.formatType !== 'app-install' && config.formatType !== 'sponsored-ar' && config.attachmentType === 'poll-sticker' && (
          <div className="space-y-3 pl-3 border-l-2 border-white/10">
            <TextInput label="Poll Question" value={config.pollQuestion} onChange={(v) => onChange({ pollQuestion: v })} />
            <div className="grid grid-cols-2 gap-2">
              <TextInput label="Emoji 1" value={config.pollEmoji1} onChange={(v) => onChange({ pollEmoji1: v })} />
              <TextInput label="Emoji 2" value={config.pollEmoji2} onChange={(v) => onChange({ pollEmoji2: v })} />
            </div>
          </div>
        )}

        {/* Q&A Sticker options */}
        {config.formatType !== 'app-install' && config.formatType !== 'sponsored-ar' && config.attachmentType === 'qa-sticker' && (
          <div className="space-y-3 pl-3 border-l-2 border-white/10">
            <TextInput label="Question" value={config.qaQuestion} onChange={(v) => onChange({ qaQuestion: v })} />
            {config.qaOptions.map((opt, i) => (
              <TextInput
                key={i}
                label={`Option ${i + 1}`}
                value={opt}
                onChange={(v) => {
                  const newOpts = [...config.qaOptions];
                  newOpts[i] = v;
                  onChange({ qaOptions: newOpts });
                }}
              />
            ))}
          </div>
        )}

        {needsCTA(config) && (
          <TextInput
            label="Bottom CTA Text"
            value={config.ctaText}
            onChange={(v) => onChange({ ctaText: v })}
            placeholder={activeQuickFill ? 'Shop Now' : undefined}
          />
        )}

        {/* Creative (first-level) */}
        {needsCreative(config.formatType) && (
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-gray-300">Creative</h2>
            <FileUpload
              label="Ad Creative Image"
              value={config.creativeImage}
              onUpload={(v) => onChange({ creativeImage: v })}
              onClear={() => onChange({ creativeImage: null })}
            />
          </div>
        )}

        {/* Format-specific sections */}
        <div className="mt-4 space-y-3">
          {/* Snap Ad / Sponsored Snap: URL */}
          {(config.formatType === 'snap-ad' || config.formatType === 'sponsored-snap' || config.formatType === 'sponsored-ar') && (
            <div className="space-y-3">
              <TextInput
                label="Destination URL"
                value={config.url}
                onChange={(v) => onChange({ url: v })}
                placeholder={activeQuickFill ? 'example.com' : undefined}
              />
            </div>
          )}

          {/* App Install: app info */}
          {config.formatType === 'app-install' && (
            <details className="group">
              <summary className="text-sm font-semibold text-gray-300 cursor-pointer list-none flex items-center gap-1.5 select-none">
                <svg className="w-3 h-3 text-gray-400 transition-transform group-open:rotate-90" viewBox="0 0 12 12" fill="none">
                  <path d="M4.5 2.5l4 3.5-4 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                App Info
              </summary>
              <div className="space-y-3 mt-3">
                <FileUpload
                  label="App Icon"
                  value={config.appIcon}
                  onUpload={(v) => onChange({ appIcon: v })}
                  onClear={() => onChange({ appIcon: null })}
                />
                <TextInput label="App Name" value={config.appName} onChange={(v) => onChange({ appName: v })} />
                <TextInput label="App Subtitle" value={config.appSubtitle} onChange={(v) => onChange({ appSubtitle: v })} />
                <TextInput label="Price Label" value={config.appPrice} onChange={(v) => onChange({ appPrice: v })} placeholder={activeQuickFill ? 'Free' : undefined} />
                <TextInput label="Ratings" value={config.appRating} onChange={(v) => onChange({ appRating: v })} placeholder={activeQuickFill ? '938k Ratings' : undefined} />
              </div>
            </details>
          )}

          {/* Domino: tiles + background */}
          {config.formatType === 'domino' && (
            <div className="space-y-3">
              <h2 className="text-sm font-semibold text-gray-300">Domino Tiles</h2>

              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1">Number of Tiles</label>
                <div className="flex gap-2">
                  {([1, 3, 4] as const).map((n) => (
                    <button
                      key={n}
                      onClick={() => handleTileCountChange(n)}
                      className={`flex-1 py-2 rounded-full text-sm font-medium transition-colors border ${
                        config.dominoTileCount === n
                          ? 'border-[#FFFC00]/80 bg-transparent text-white'
                          : 'border-transparent bg-white/5 text-white/60 hover:bg-white/10'
                      }`}
                    >
                      {n === 1 ? 'Single' : n === 3 ? 'Three' : 'Four'}
                    </button>
                  ))}
                </div>
              </div>

              <FileUpload
                label="Background Image"
                value={config.dominoBackground}
                onUpload={(v) => onChange({ dominoBackground: v })}
                onClear={() => onChange({ dominoBackground: null })}
              />

              {config.dominoTiles.slice(0, config.dominoTileCount).map((tile, i) => (
                <div key={i} className="bg-white/5 rounded-lg p-3 space-y-2">
                  <div className="text-xs font-semibold text-gray-400">Tile {i + 1}</div>
                  <TextInput
                    label="Product Name"
                    value={tile.productName}
                    onChange={(v) => updateTile(i, { productName: v })}
                  />
                  <TextInput
                    label="Price"
                    value={tile.price}
                    onChange={(v) => updateTile(i, { price: v })}
                  />
                  <FileUpload
                    label="Product Image"
                    value={tile.image}
                    onUpload={(v) => updateTile(i, { image: v })}
                    onClear={() => updateTile(i, { image: null })}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="h-px bg-white/10 mt-6" />
      <p className="text-xs text-gray-500 mt-3">
        Crafted with Cursor by Shuang Li. Please reach out with any feedback.
      </p>
    </div>
  );
};

export default InputPanel;
