import { toBlob, toPng } from 'html-to-image';
import { saveAs } from 'file-saver';

export async function exportNodeToPngDataUrl(node: HTMLElement): Promise<string | null> {
  try {
    return await toPng(node, {
      pixelRatio: 2,
      cacheBust: true,
      backgroundColor: 'transparent',
    });
  } catch (err) {
    console.error('Failed to generate PNG data URL:', err);
    return null;
  }
}

export async function exportNodeToPngBlob(node: HTMLElement): Promise<Blob | null> {
  try {
    const blob = await toBlob(node, {
      pixelRatio: 2,
      cacheBust: true,
      backgroundColor: 'transparent',
    });
    return blob ?? null;
  } catch (err) {
    console.error('Failed to generate PNG blob:', err);
    return null;
  }
}

export function downloadBlob(blob: Blob, filename: string) {
  saveAs(blob, filename);
}
