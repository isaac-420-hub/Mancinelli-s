import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Mancinelli\'s Auto Repair Center - Denver, CO Since 1950';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: 'linear-gradient(135deg, #1E2328 0%, #2a3038 100%)',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '60px',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '30px',
          }}
        >
          <div
            style={{
              background: '#B3261E',
              color: '#F7F3EA',
              fontSize: '80px',
              fontWeight: 'bold',
              padding: '20px 40px',
              fontFamily: 'Oswald',
              letterSpacing: '4px',
            }}
          >
            M
          </div>
        </div>
        <div
          style={{
            fontSize: '60px',
            fontWeight: 'bold',
            color: '#F7F3EA',
            fontFamily: 'Oswald',
            textAlign: 'center',
            letterSpacing: '2px',
          }}
        >
          MANCINELLI'S AUTO REPAIR
        </div>
        <div
          style={{
            fontSize: '30px',
            color: '#B3261E',
            marginTop: '20px',
            fontFamily: 'Inter',
            fontWeight: '600',
          }}
        >
          Denver, CO • Since 1950 • Family Owned
        </div>
      </div>
    ),
    { ...size }
  );
}