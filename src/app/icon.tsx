import { ImageResponse } from 'next/og'

export const size = {
  width: 512,
  height: 512,
}

export const contentType = 'image/png'

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#09090B',
          borderRadius: 96,
          border: '8px solid rgba(255, 255, 255, 0.12)',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 16,
          }}
        >
          <div
            style={{
              width: 180,
              height: 18,
              borderRadius: 9,
              backgroundColor: '#34D399',
            }}
          />
          <div
            style={{
              fontSize: 164,
              fontWeight: 700,
              color: '#ECECEF',
              lineHeight: 1,
              letterSpacing: '-0.04em',
              fontFamily: 'monospace',
            }}
          >
            10
          </div>
          <div
            style={{
              width: 110,
              height: 12,
              borderRadius: 6,
              backgroundColor: 'rgba(236, 236, 239, 0.25)',
            }}
          />
        </div>
      </div>
    ),
    { ...size },
  )
}
