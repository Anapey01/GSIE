import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

// The picture shown when a link to the site is shared on WhatsApp, Facebook, X or LinkedIn.
// Story pages use their own cover photo instead.
export const alt = 'The GhIE student chapter at USTED';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const asData = async (path, type) =>
  `data:${type};base64,${(await readFile(join(process.cwd(), 'public', path))).toString('base64')}`;

// The site's heading font. Without a network the image is still made, in the default font.
async function headingFont() {
  try {
    const css = await (await fetch('https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@700', { signal: AbortSignal.timeout(8000) })).text();
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    if (!url) return [];
    const data = await (await fetch(url, { signal: AbortSignal.timeout(8000) })).arrayBuffer();
    return [{ name: 'Hanken Grotesk', data, weight: 700, style: 'normal' }];
  } catch {
    return [];
  }
}

export default async function OpenGraphImage() {
  const [photo, logo, fonts] = await Promise.all([
    asData('images/chapter/annual-dinner-group.jpg', 'image/jpeg'),
    asData('images/ghie-logo-white.png', 'image/png'),
    headingFont(),
  ]);

  return new ImageResponse(
    (
      <div style={{ position: 'relative', display: 'flex', width: '100%', height: '100%', background: '#0c2340' }}>
        <img src={photo} alt="" width={1200} height={675} style={{ position: 'absolute', top: -20, left: 0, objectFit: 'cover' }} />
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: 1200,
            height: 630,
            display: 'flex',
            backgroundImage: 'linear-gradient(to top, rgba(12,35,64,0.98) 0%, rgba(12,35,64,0.9) 50%, rgba(12,35,64,0.35) 100%)',
          }}
        />
        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: '100%', padding: '56px 64px' }}>
          <img src={logo} alt="" width={198} height={64} style={{ alignSelf: 'flex-start' }} />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', width: 72, height: 6, background: '#00a2e8', marginBottom: 28 }} />
            <div style={{ fontFamily: 'Hanken Grotesk', fontSize: 76, fontWeight: 700, color: 'white', lineHeight: 1.02, letterSpacing: '-0.03em', maxWidth: 900 }}>
              The GhIE student chapter at USTED
            </div>
            <div style={{ fontSize: 30, color: '#cbd5e1', marginTop: 22 }}>Ghana Institution of Engineering · Student chapter</div>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts }
  );
}
