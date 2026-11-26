import { ImageResponse } from 'next/og'

// Imagen Open Graph de marca por defecto para todo el sitio (1200x630).
// Next.js la aplica automáticamente a la portada, las landings de ciudad y
// cualquier ruta que no defina su propia og:image (los posts del blog sí la
// definen con su foto destacada y la sobreescriben).
export const alt = 'Renttia · Gestión de alquiler garantizado'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'center',
          backgroundColor: '#123462',
          padding: '90px',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            fontSize: 150,
            fontWeight: 700,
            color: '#ffffff',
            letterSpacing: '-4px',
            display: 'flex',
          }}
        >
          Renttia
        </div>
        <div
          style={{
            marginTop: 24,
            fontSize: 48,
            color: '#F5C842',
            fontWeight: 600,
            display: 'flex',
          }}
        >
          Alquiler garantizado el día 1
        </div>
        <div
          style={{
            marginTop: 36,
            fontSize: 34,
            color: 'rgba(255,255,255,0.8)',
            display: 'flex',
          }}
        >
          Zaragoza · Huesca · Logroño · Burgos
        </div>
      </div>
    ),
    { ...size }
  )
}
