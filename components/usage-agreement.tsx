'use client'

import { useEffect, useId, useState } from 'react'
import { Button } from '@/components/ui/button'
import { AGREEMENT_VERSION, LEGAL_DEVELOPER } from '@/lib/legal'

const STORAGE_KEY = 'studbud_terms_accepted'

function hasAccepted() {
  try {
    return localStorage.getItem(STORAGE_KEY) === AGREEMENT_VERSION
  } catch {
    return false
  }
}

export function UsageAgreement() {
  const [open, setOpen] = useState(false)
  const [checked, setChecked] = useState(false)
  const titleId = useId()
  const descId = useId()
  const checkId = useId()

  useEffect(() => {
    if (!hasAccepted()) setOpen(true)
  }, [])

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [open])

  if (!open) return null

  function accept() {
    try {
      localStorage.setItem(STORAGE_KEY, AGREEMENT_VERSION)
    } catch {
      // Storage blocked: accept for this session only.
    }
    setOpen(false)
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center bg-foreground/60 p-4 sm:items-center">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
        className="flex max-h-[90dvh] w-full max-w-lg flex-col gap-4 overflow-y-auto rounded-lg border bg-background p-6 text-foreground shadow-xl"
      >
        <h2 id={titleId} className="text-balance text-lg font-semibold">
          Safety and liability agreement
        </h2>
        <div id={descId} className="flex flex-col gap-3 text-sm leading-relaxed text-muted-foreground">
          <p>
            {
              'This app is a study and reference aid. It does not replace the code adopted in your area, manufacturer instructions, your training, or the judgement of a licensed professional.'
            }
          </p>
          <p className="font-medium text-foreground">
            {`I UNDERSTAND THAT TRADE WORK CAN CAUSE SERIOUS INJURY, DEATH, FIRE AND PROPERTY DAMAGE. I USE THIS APP AT MY OWN RISK AND, TO THE FULLEST EXTENT PERMITTED BY LAW, I RELEASE ${LEGAL_DEVELOPER.toUpperCase()}, ITS OWNERS AND CONTRIBUTORS FROM ALL CLAIMS FOR PERSONAL INJURY, DEATH, PROPERTY DAMAGE OR OTHER LOSS ARISING FROM MY USE OF THE APP, INCLUDING CLAIMS CAUSED BY THEIR NEGLIGENCE.`}
          </p>
          <p>
            {'Read the full '}
            <a href="/terms" target="_blank" rel="noopener" className="font-medium text-primary underline underline-offset-4">
              Terms of Use
            </a>
            {' before continuing.'}
          </p>
        </div>
        <label htmlFor={checkId} className="flex items-start gap-3 text-sm leading-relaxed">
          <input
            id={checkId}
            type="checkbox"
            autoFocus
            checked={checked}
            onChange={(e) => setChecked(e.target.checked)}
            className="mt-1 size-4 shrink-0 accent-primary"
          />
          <span>I have read, understand and agree to the Terms of Use, including the assumption of risk and release of liability.</span>
        </label>
        <Button onClick={accept} disabled={!checked} className="w-full">
          I agree
        </Button>
      </div>
    </div>
  )
}
