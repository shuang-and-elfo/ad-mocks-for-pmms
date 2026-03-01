export function extractImageBg(dataUrl: string): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) { resolve('#9ca3af'); return; }

      ctx.drawImage(img, 0, 0);

      const corners = [
        [0, 0],
        [img.width - 1, 0],
        [0, img.height - 1],
        [img.width - 1, img.height - 1],
      ];

      let r = 0, g = 0, b = 0, count = 0;
      for (const [x, y] of corners) {
        const px = ctx.getImageData(x, y, 1, 1).data;
        r += px[0]; g += px[1]; b += px[2];
        count++;
      }

      r = Math.round(r / count);
      g = Math.round(g / count);
      b = Math.round(b / count);

      resolve(`rgb(${r},${g},${b})`);
    };
    img.onerror = () => resolve('#9ca3af');
    img.src = dataUrl;
  });
}
