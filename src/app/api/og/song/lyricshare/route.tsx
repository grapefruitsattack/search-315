import { ImageResponse } from '@vercel/og';
import { NextRequest } from 'next/server';

export const runtime = 'edge';

function count(str:string) {

    let len: number = 0;

    for (let i = 0; i < str.length; i++) {
      (str[i].match(/[ -~]/)) ? len += 1 : len += 2;
    }

    return len;

}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const songTitle = searchParams.get('songTitle') ?? '';
  const displayArtist = searchParams.get('displayArtist') ?? '';
  const artwork = searchParams.get('artwork') ?? '';

  const songTitleCount = count(songTitle);
  const fontSizeStr: string 
     = songTitleCount>=21?'50px'
      :songTitleCount>=16?'60px':'70px';

  const origin = new URL(request.url).origin;

  const fontUrl =
    `${origin}/fonts/NotoSansJP-Bold-subset.ttf`;

  const fontResponse = await fetch(fontUrl);

  if (!fontResponse.ok) {
    throw new Error(
      `Font fetch failed: ${fontResponse.status} ${fontResponse.statusText}`
    );
  }

  const fontData = await fontResponse.arrayBuffer();
  
  const contentType = fontResponse.headers.get('content-type');

  const artworkUrl =
    `${origin}/artwork/${encodeURIComponent(artwork)}.png`;

  const logoUrl =
    `${origin}/search315_logo.svg`;

  // OGP用背景SVG
  const backgroundUrl =
    `${origin}/og/ogp_lysirc_share.png`;

  return new ImageResponse(
    (
      <div
        style={{
          width: '1200px',
          height: '630px',

          display: 'flex',

          position: 'relative',
          overflow: 'hidden',

          fontFamily: 'Noto Sans JP',
          color: '#111111',
        }}
      >

        {/* ========================================
            背景
        ======================================== */}
        <img
          src={backgroundUrl}
          width="1200"
          height="630"
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: '1200px',
            height: '630px',
            objectFit: 'cover',
            zIndex: 0,
          }}
        />


        {/* ========================================
            コンテンツ
        ======================================== */}
        <div
          style={{
            position: 'absolute',

            left: 0,
            top: 0,

            width: '1200px',
            height: '630px',

            display: 'flex',
            flexDirection: 'column',

            zIndex: 1,
          }}
        >

        {/* Header */}
        <div
          style={{
            position: 'absolute',
            top: '45px',
            left: '340px',
            right: '340px',

            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',

            gap: '12px',
          }}
        >
          {/* Artwork */}
          <div
            style={{
              width: '96px',
              height: '96px',

              display: 'flex',
              flexShrink: 0,

              borderRadius: '14px',
              overflow: 'hidden',
            }}
          >
            <img
              src={artworkUrl}
              width="96"
              height="96"
              style={{
                width: '96px',
                height: '96px',
                objectFit: 'cover',
              }}
            />
          </div>

          {/* Artist */}
          <div
            style={{
              width: '500px',

              display: 'block',

              fontSize: '30px',
              fontWeight: 400,
              color: '#525252',

              lineHeight: 1.4,

              maxHeight: '90px',
              overflow: 'hidden',

              lineClamp: 2,
            }}
          >
            {displayArtist}
          </div>
        </div>


        {/* Main Content */}
        <div
          style={{
            position: 'absolute',

            top: '160px',
            left: '330px',
            right: '330px',
            bottom: '280px',

            display: 'flex',
            flexDirection: 'column',

            alignItems: 'center',
            justifyContent: 'center',

            textAlign: 'center',
          }}
        >
          {/* Song Title */}
          <div
            style={{
              width: '540px',

              display: 'block',

              fontSize: fontSizeStr,
              fontWeight: 400,

              lineHeight: 1.25,

              maxHeight: '190px',
              overflow: 'hidden',

              lineClamp: 3,

              textAlign: 'center',

              paddingLeft: '15px',
              paddingRight: '15px',
            }}
          >
            {songTitle}
          </div>
        </div>

        </div>

      </div>
    ),
    {
      width: 1200,
      height: 630,

      fonts: [
        {
          name: 'Noto Sans JP',
          data: fontData,
          weight: 400,
          style: 'normal',
        },
      ],

      headers: {
        'Cache-Control':
          'public, s-maxage=31536000, stale-while-revalidate=86400',
      },
    }
  );
}