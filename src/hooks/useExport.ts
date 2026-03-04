import { useCallback, RefObject } from 'react';
import { exportNodeToPngBlob, exportNodeToPngDataUrl, downloadBlob } from '../utils/exportPng';

export function useExport(ref: RefObject<HTMLDivElement | null>) {
  const generatePng = useCallback(async (): Promise<string | null> => {
    if (!ref.current) return null;
    return exportNodeToPngDataUrl(ref.current);
  }, [ref]);

  const download = useCallback(async (filename = 'snap-ad-mock.png') => {
    if (!ref.current) return;
    const blob = await exportNodeToPngBlob(ref.current);
    if (!blob) return;
    downloadBlob(blob, filename);
  }, [ref]);

  const copyToClipboard = useCallback(async () => {
    const dataUrl = await generatePng();
    if (!dataUrl) return false;
    try {
      const response = await fetch(dataUrl);
      const blob = await response.blob();
      await navigator.clipboard.write([
        new ClipboardItem({ 'image/png': blob }),
      ]);
      return true;
    } catch (err) {
      console.error('Failed to copy to clipboard:', err);
      return false;
    }
  }, [generatePng]);

  return { download, copyToClipboard };
}
