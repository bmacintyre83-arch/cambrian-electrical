'use client'

import { useRef, useState } from 'react'
import { BookOpen, Calculator, Library, Search, ShieldAlert, X, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { closeDialog, openDialog } from '@/lib/dialog'
import { TOOL_GROUPS, TOOLS, type ToolGroupId, type ToolId } from '@/lib/tools'
import { toolHref } from './tool-nav'

const TAB_META: Record<ToolGroupId, { short: string; icon: LucideIcon }> = {
  calculators: { short: 'Calculators', icon: Calculator },
  reference: { short: 'Reference', icon: Library },
  study: { short: 'Study', icon: BookOpen },
  safety: { short: 'Safety', icon: ShieldAlert },
}

export function MobileTabBar({ active, onSearch }: { active: ToolId; onSearch: () => void }) {
  const sheetRef = useRef<HTMLDialogElement>(null)
  const [openGroup, setOpenGroup] = useState<ToolGroupId | null>(null)
  const activeGroup = TOOLS.find((t) => t.id === active)?.group

  function openSheet(id: ToolGroupId) {
    const groupTools = TOOLS.filter((t) => t.group === id)
    if (groupTools.length === 1) {
      window.location.hash = toolHref(groupTools[0].id)
      return
    }
    setOpenGroup(id)
    openDialog(sheetRef.current)
  }

  function closeSheet() {
    closeDialog(sheetRef.current)
  }

  const sheetGroup = TOOL_GROUPS.find((g) => g.id === openGroup)
  const sheetTools = TOOLS.filter((t) => t.group === openGroup)

  return (
    <>
      <nav
        aria-label="Main"
        className="fixed inset-x-0 bottom-0 z-30 border-t bg-card/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
      >
        <ul className="mx-auto grid max-w-lg grid-cols-5">
          {TOOL_GROUPS.map((g) => {
            const { short, icon: Icon } = TAB_META[g.id]
            const current = g.id === activeGroup
            return (
              <li key={g.id}>
                <button
                  type="button"
                  onClick={() => openSheet(g.id)}
                  aria-haspopup="dialog"
                  aria-current={current ? 'true' : undefined}
                  className="flex h-16 w-full flex-col items-center justify-center gap-1 text-xs font-medium text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring aria-[current=true]:text-primary"
                >
                  <span
                    className={cn(
                      'flex h-8 w-14 items-center justify-center rounded-full transition-colors',
                      current && 'bg-primary/10',
                    )}
                  >
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  {short}
                </button>
              </li>
            )
          })}
          <li>
            <button
              type="button"
              onClick={onSearch}
              aria-haspopup="dialog"
              className="flex h-16 w-full flex-col items-center justify-center gap-1 text-xs font-medium text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
            >
              <span className="flex h-8 w-14 items-center justify-center rounded-full">
                <Search aria-hidden="true" className="size-5" />
              </span>
              Search
            </button>
          </li>
        </ul>
      </nav>

      <dialog
        ref={sheetRef}
        aria-label={sheetGroup ? `${sheetGroup.label} tools` : 'Tools'}
        onClick={(e) => {
          if (e.target === sheetRef.current) closeSheet()
        }}
        className="mx-0 mt-auto mb-0 max-h-[80dvh] w-full max-w-none rounded-t-2xl border-t bg-card p-0 text-card-foreground shadow-2xl backdrop:bg-primary/50 backdrop:backdrop-blur-sm md:hidden"
      >
        <div className="flex max-h-[80dvh] flex-col pb-[env(safe-area-inset-bottom)]">
          <div className="flex justify-center pt-2" aria-hidden="true">
            <span className="h-1 w-10 rounded-full bg-border" />
          </div>
          <div className="flex items-center justify-between gap-3 px-4 pt-2 pb-3">
            <h2 className="text-base font-semibold">{sheetGroup?.label}</h2>
            <button
              type="button"
              onClick={closeSheet}
              className="flex size-11 items-center justify-center rounded-full text-muted-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X aria-hidden="true" className="size-5" />
              <span className="sr-only">Close</span>
            </button>
          </div>
          <ul className="flex flex-col overflow-y-auto px-2 pb-4">
            {sheetTools.map((t) => {
              const Symbol = t.symbol
              const current = t.id === active
              return (
                <li key={t.id}>
                  <a
                    href={toolHref(t.id)}
                    onClick={closeSheet}
                    aria-current={current ? 'page' : undefined}
                    className="flex min-h-14 items-center gap-3 rounded-xl px-3 py-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring aria-[current=page]:bg-primary/10"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border bg-background text-primary">
                      <Symbol className="size-6" />
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="text-sm font-medium">{t.label}</span>
                      <span className="truncate text-xs text-muted-foreground">{t.blurb}</span>
                    </span>
                    {current && <span className="text-xs font-medium text-primary">Open</span>}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </dialog>
    </>
  )
}
