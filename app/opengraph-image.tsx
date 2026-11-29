import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

export const alt = "Electrical Kit™: Ohm's law, colour codes, code reference and practice quizzes for electricians"
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const asDataUrl = async (file: string) =>
  `data:image/png;base64,${(await readFile(join(process.cwd(), 'public', file))).toString('base64')}`

export default async function OpengraphImage() {
  const [icon, phone] = await Promise.all([asDataUrl('icon-192.png'), asDataUrl('screenshots/phone/dark/ohms.png')])

  return new ImageResponse(
    (
      <div style={{ display: 'flex', width: '100%', height: '100%', background: '#1e2a44', color: '#f8fafc', padding: '64px 72px', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: 700 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <img src={icon} width={88} height={88} style={{ borderRadius: 20 }} alt="" />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ fontSize: 40, fontWeight: 700 }}>Electrical Kit™</div>
              <div style={{ fontSize: 22, color: '#f5b041', letterSpacing: 4 }}>STUDBUD APPS</div>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.05 }}>The electrician&apos;s pocket toolkit</div>
            <div style={{ fontSize: 28, color: '#cbd5e1', lineHeight: 1.35 }}>
              Ohm&apos;s law, colour codes, CEC and NEC reference, symbols and practice quizzes. Works offline.
            </div>
          </div>
          <div style={{ display: 'flex', fontSize: 24, color: '#f5b041' }}>Android · Windows</div>
        </div>
        <img src={phone} width={282} height={502} style={{ borderRadius: 32, border: '6px solid #334155', alignSelf: 'center' }} alt="" />
      </div>
    ),
    size,
  )
}
