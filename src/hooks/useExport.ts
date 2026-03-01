import { useCallback, RefObject } from 'react';
import { toPng } from 'html-to-image';

export function useExport(ref: RefObject<HTMLDivElement | null>) {
  const generatePng = useCallback(async (): Promise<string | null> => {
    if (!ref.current) return null;
    try {
      const dataUrl = await toPng(ref.current, {
        pixelRatio: 2,
        cacheBust: true,
      });
      return dataUrl;
    } catch (err) {
      console.error('Failed to generate PNG:', err);
      return null;
    }
  }, [ref]);

  const download = useCallback(async (filename = 'snap-ad-mock.png') => {
    const dataUrl = await generatePng();
    if (!dataUrl) return;
    const link = document.createElement('a');
    link.download = filename;
    link.href = dataUrl;
    link.click();
  }, [generatePng]);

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
