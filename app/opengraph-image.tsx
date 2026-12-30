import { ImageResponse } from 'next/og';
export const alt = 'Shivani Toorpu | Software engineering portfolio';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: 90,
        color: 'white',
        background: 'radial-gradient(ellipse at 95% 95%, #5146a9, #080917 65%)',
      }}
    >
      <div style={{ fontSize: 32, color: '#c9baff' }}>
        SOFTWARE ENGINEERING / HYDERABAD
      </div>
      <div style={{ fontSize: 124, letterSpacing: -7, marginTop: 36 }}>
        Shivani Toorpu
      </div>
      <div style={{ fontSize: 42, color: '#cbccec' }}>
        Web applications, APIs and applied AI
      </div>
    </div>,
    size
  );
}
