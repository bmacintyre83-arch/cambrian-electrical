import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

export const alt = 'STUDBUD Apps: offline toolkits for the trades'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OpengraphImage() {
  const svg = await readFile(join(process.cwd(), 'public', 'studbud-mark.svg'))
  const mark = `data:image/svg+xml;base64,${svg.toString('base64')}`

  return new ImageResponse(
    (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: '100%', height: '100%', background: '#1e2a44', color: '#f8fafc', padding: '72px 80px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
          <img src={mark} width={132} height={132} style={{ borderRadius: 30 }} alt="" />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 76, fontWeight: 900, letterSpacing: -2, lineHeight: 1 }}>STUDBUD</div>
            <div style={{ fontSize: 28, color: '#f5b041', letterSpacing: 18, marginTop: 8 }}>APPS</div>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.05 }}>Offline toolkits for the trades.</div>
          <div style={{ fontSize: 28, color: '#cbd5e1' }}>Calculators, code references and study tools for every trade</div>
        </div>
      </div>
    ),
    size,
  )
}
