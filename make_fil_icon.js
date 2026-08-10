const fs = require('fs');
const zlib = require('zlib');

function generateFilPNG(size, filepath) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8;  // 8-bit depth
  ihdr[9] = 6;  // RGBA color
  ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;

  function makeChunk(type, data) {
    const len = Buffer.alloc(4);
    len.writeUInt32BE(data.length, 0);
    const t = Buffer.from(type, 'ascii');
    const body = Buffer.concat([t, data]);
    const crc = zlib.crc32(body);
    const crcBuf = Buffer.alloc(4);
    crcBuf.writeUInt32BE(crc >>> 0, 0);
    return Buffer.concat([len, body, crcBuf]);
  }

  const rawRows = Buffer.alloc(size * (1 + size * 4));
  const cx = size / 2;
  const cy = size / 2;
  const radius = size * 0.44;

  for (let y = 0; y < size; y++) {
    const rowStart = y * (1 + size * 4);
    rawRows[rowStart] = 0;
    for (let x = 0; x < size; x++) {
      const px = rowStart + 1 + x * 4;
      const dx = x - cx;
      const dy = y - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);

      // Default: Deep Emerald Slate (#0C1312)
      let r = 12, g = 19, b = 18, a = 255;

      // Outer Ring
      const isRing = (dist >= radius * 0.88 && dist <= radius * 0.98);

      // "Fil" Thread wave SVG path simulation
      const waveY = cy + Math.sin((x - cx) * 0.05) * (size * 0.15);
      const isThread = (Math.abs(y - waveY) < size * 0.035);

      if (isThread) {
        // Emerald Glow (#4FBFAF)
        r = 79; g = 191; b = 175; a = 255;
      } else if (isRing) {
        // Brass Accent (#C79B3E)
        r = 199; g = 155; b = 62; a = 255;
      } else if (dist < radius) {
        // Inner Dark Wash (#141D1C)
        r = 20; g = 29; b = 28; a = 255;
      }

      rawRows[px] = r;
      rawRows[px+1] = g;
      rawRows[px+2] = b;
      rawRows[px+3] = a;
    }
  }

  const compressed = zlib.deflateSync(rawRows);
  const png = Buffer.concat([
    signature,
    makeChunk('IHDR', ihdr),
    makeChunk('IDAT', compressed),
    makeChunk('IEND', Buffer.alloc(0))
  ]);

  fs.writeFileSync(filepath, png);
}

generateFilPNG(192, 'C:/Users/K2R/.gemini/antigravity/scratch/fil/icon-192.png');
generateFilPNG(512, 'C:/Users/K2R/.gemini/antigravity/scratch/fil/icon-512.png');
console.log('Fil PWA Icons Generated Successfully!');
