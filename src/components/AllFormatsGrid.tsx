import React, { useMemo, useRef, useState } from 'react';
import JSZip from 'jszip';
import { FormatType, GridPreset, MockConfig } from '../types';
import { buildTileState } from '../constants/gridFormats';
import MockPreview from './MockPreview';
import { downloadBlob, exportNodeToPngBlob } from '../utils/exportPng';

interface AllFormatsGridProps {
  baseConfig: MockConfig;
  presets: GridPreset[];
  onPickPreset?: (preset: GridPreset) => void;
}

const sanitizeFileName = (value: string) =>
  value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '') || 'brand';

const FORMAT_SECTIONS: Array<{ formatType: FormatType; label: string }> = [
  { formatType: 'snap-ad', label: 'Snap Ad' },
  { formatType: 'sponsored-snap', label: 'Sponsored Snap' },
  { formatType: 'domino', label: 'Domino' },
  { formatType: 'app-install', label: 'App Install' },
];

const AllFormatsGrid: React.FC<AllFormatsGridProps> = ({ baseConfig, presets, onPickPreset }) => {
  const tileRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const [copyingId, setCopyingId] = useState<string | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [bulkProgress, setBulkProgress] = useState<{ current: number; total: number } | null>(null);
  const [bulkBusy, setBulkBusy] = useState<'copy' | 'download' | null>(null);

  const tileConfigs = useMemo(
    () => presets.map((preset) => ({ preset, config: buildTileState(baseConfig, preset) })),
    [baseConfig, presets],
  );
  const sections = useMemo(
    () =>
      FORMAT_SECTIONS.map((section) => ({
        ...section,
        tiles: tileConfigs.filter(({ preset }) => preset.formatType === section.formatType),
      })).filter((section) => section.tiles.length > 0),
    [tileConfigs],
  );

  const brandFilePrefix = sanitizeFileName(baseConfig.brandName || 'brand-name');

  const exportTileBlob = async (presetId: string) => {
    const node = tileRefs.current[presetId];
    if (!node) return null;
    return exportNodeToPngBlob(node);
  };

  const handleDownloadTile = async (preset: GridPreset) => {
    setDownloadingId(preset.id);
    const blob = await exportTileBlob(preset.id);
    if (blob) {
      downloadBlob(blob, `${brandFilePrefix}_${preset.id}.png`);
    }
    setDownloadingId(null);
  };

  const handleCopyTile = async (preset: GridPreset) => {
    setCopyingId(preset.id);
    const blob = await exportTileBlob(preset.id);
    if (blob && 'ClipboardItem' in window && navigator.clipboard?.write) {
      try {
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
      } catch (err) {
        console.error('Failed to copy tile image to clipboard:', err);
      }
    }
    setCopyingId(null);
  };

  const buildZip = async () => {
    const zip = new JSZip();
    setBulkProgress({ current: 0, total: presets.length });

    for (let i = 0; i < presets.length; i += 1) {
      const preset = presets[i];
      const blob = await exportTileBlob(preset.id);
      if (blob) {
        zip.file(`${brandFilePrefix}_${preset.id}.png`, blob);
      }
      setBulkProgress({ current: i + 1, total: presets.length });
    }

    return zip.generateAsync({ type: 'blob' });
  };

  const handleDownloadAll = async () => {
    setBulkBusy('download');
    try {
      const zipBlob = await buildZip();
      downloadBlob(zipBlob, `${brandFilePrefix}_snap_mocks.zip`);
    } finally {
      setBulkProgress(null);
      setBulkBusy(null);
    }
  };

  const handleCopyAll = async () => {
    setBulkBusy('copy');
    try {
      if (!('ClipboardItem' in window) || !navigator.clipboard?.write) {
        await handleDownloadAll();
        return;
      }

      const clipboardItems: ClipboardItem[] = [];
      setBulkProgress({ current: 0, total: presets.length });
      for (let i = 0; i < presets.length; i += 1) {
        const preset = presets[i];
        const blob = await exportTileBlob(preset.id);
        if (blob) {
          clipboardItems.push(new ClipboardItem({ 'image/png': blob }));
        }
        setBulkProgress({ current: i + 1, total: presets.length });
      }

      if (clipboardItems.length) {
        try {
          await navigator.clipboard.write(clipboardItems);
        } catch (err) {
          console.error('Failed to copy all to clipboard, falling back to ZIP download:', err);
          const zipBlob = await buildZip();
          downloadBlob(zipBlob, `${brandFilePrefix}_snap_mocks.zip`);
        }
      }
    } finally {
      setBulkProgress(null);
      setBulkBusy(null);
    }
  };

  return (
    <div className="w-full h-full flex flex-col">
      <div className="flex-1 overflow-y-auto px-4 pb-3">
        <div className="space-y-5">
          {sections.map((section) => (
            <section key={section.formatType}>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-semibold text-white/85">{section.label}</h3>
                <span className="text-xs text-white/45">{section.tiles.length} variants</span>
              </div>
              <div className="flex gap-2.5 overflow-x-auto pb-1 pr-1">
                {section.tiles.map(({ preset, config }) => (
                  <div
                    key={preset.id}
                    className="group shrink-0 w-[190px] rounded-xl bg-white/[0.03] px-1.5 py-3 cursor-pointer transition-colors"
                    onClick={() => onPickPreset?.(preset)}
                  >
                    <div className="relative mb-2.5 px-[15px]">
                      <p className="text-xs font-medium text-white/90 whitespace-nowrap overflow-hidden text-ellipsis">
                        {preset.label}
                      </p>
                      <div className="absolute right-[15px] top-1/2 -translate-y-1/2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            void handleCopyTile(preset);
                          }}
                          className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
                          aria-label="Copy preview"
                          title="Copy"
                        >
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className={copyingId === preset.id ? 'opacity-50' : ''}>
                            <rect x="9" y="9" width="13" height="13" rx="2" stroke="currentColor" strokeWidth="1.8" />
                            <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" stroke="currentColor" strokeWidth="1.8" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            void handleDownloadTile(preset);
                          }}
                          className="w-7 h-7 rounded-full bg-[#FFFC00] hover:bg-[#FFFC00]/80 text-black flex items-center justify-center"
                          aria-label="Download preview"
                          title="Download"
                        >
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className={downloadingId === preset.id ? 'opacity-50' : ''}>
                            <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </button>
                      </div>
                    </div>
                    <div className="h-[334px] overflow-hidden flex items-center justify-center">
                      <div
                        ref={(node) => {
                          tileRefs.current[preset.id] = node;
                        }}
                        className="origin-center"
                        style={{ transform: 'scale(0.38)' }}
                      >
                        <MockPreview
                          config={config}
                          storySegment={config.showEndCard ? 1 : 0}
                          sponsoredFrameIndex={config.formatType === 'sponsored-snap' ? 1 : 0}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      <div className="px-4 pb-5 pt-3 border-t border-white/10 flex items-center justify-between gap-3">
        <div className="text-xs text-white/55">
          {bulkProgress ? `Generating ${bulkProgress.current}/${bulkProgress.total}...` : 'Export all formats at once'}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => void handleCopyAll()}
            className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-sm font-medium rounded-full transition-colors"
            disabled={bulkBusy !== null}
          >
            {bulkBusy === 'copy' ? 'Copying...' : 'Copy all'}
          </button>
          <button
            type="button"
            onClick={() => void handleDownloadAll()}
            className="px-4 py-2 bg-[#FFFC00] hover:bg-[#FFFC00]/80 text-black text-sm font-medium rounded-full transition-colors"
            disabled={bulkBusy !== null}
          >
            {bulkBusy === 'download' ? 'Preparing ZIP...' : 'Download all PNGs'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AllFormatsGrid;
