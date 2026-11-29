'use client'

import { useSyncExternalStore } from 'react'
import { HEADER_COLORS, HEADER_STORAGE_KEY, THEME_STORAGE_KEY, type HeaderColor } from './theme-script'

export type { HeaderColor }

export type ThemePreference = 'system' | 'light' | 'dark'

const THEME_EVENT = 'elec-kit-theme-change'

/** Must match `viewport.themeColor` in app/layout.tsx; used on pages without an app header. */
const DEFAULT_THEME_COLOR = '#1e2a44'

function readPreference(): ThemePreference {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY)
    return value === 'system' || value === 'dark' ? value : 'light'
  } catch {
    return 'light'
  }
}

function systemPrefersDark() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

/** Matches the browser/OS chrome (status bar, title bar) to the header. Mirrors the boot script. */
export function syncThemeColor() {
  const metas = document.querySelectorAll('meta[name="theme-color"]')
  if (!metas.length) return
  const setAll = (color: string) => metas.forEach((meta) => meta.setAttribute('content', color))
  const bar = document.querySelector('.brand-bar')
  if (!bar) {
    setAll(DEFAULT_THEME_COLOR)
    return
  }
  const ctx = document.createElement('canvas').getContext('2d')
  if (!ctx) return
  ctx.fillStyle = getComputedStyle(bar).backgroundColor
  ctx.fillRect(0, 0, 1, 1)
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data
  setAll(`rgb(${r},${g},${b})`)
}

function applyTheme(preference: ThemePreference) {
  const dark = preference === 'dark' || (preference === 'system' && systemPrefersDark())
  const root = document.documentElement
  root.classList.toggle('dark', dark)
  // "only light" opts out of Android Chrome's auto-darkening, which would otherwise repaint the light theme dark.
  root.style.colorScheme = dark ? 'dark' : 'only light'
  syncThemeColor()
}

export function setThemePreference(preference: ThemePreference) {
  try {
    if (preference === 'light') localStorage.removeItem(THEME_STORAGE_KEY)
    else localStorage.setItem(THEME_STORAGE_KEY, preference)
  } catch {}
  applyTheme(preference)
  window.dispatchEvent(new Event(THEME_EVENT))
}

function subscribe(callback: () => void) {
  const media = window.matchMedia('(prefers-color-scheme: dark)')
  const onSystemChange = () => {
    if (readPreference() === 'system') applyTheme('system')
    callback()
  }
  const onStorage = (e: StorageEvent) => {
    if (e.key !== THEME_STORAGE_KEY) return
    applyTheme(readPreference())
    callback()
  }
  // Safari before 14 (older iPhones/iPads) only supports the deprecated addListener API.
  if (typeof media.addEventListener === 'function') media.addEventListener('change', onSystemChange)
  else media.addListener(onSystemChange)
  window.addEventListener('storage', onStorage)
  window.addEventListener(THEME_EVENT, callback)
  return () => {
    if (typeof media.removeEventListener === 'function') media.removeEventListener('change', onSystemChange)
    else media.removeListener(onSystemChange)
    window.removeEventListener('storage', onStorage)
    window.removeEventListener(THEME_EVENT, callback)
  }
}

export function useThemePreference() {
  return useSyncExternalStore(subscribe, readPreference, () => 'light' as ThemePreference)
}

const HEADER_EVENT = 'elec-kit-header-change'

function readHeaderColor(): HeaderColor {
  try {
    const value = localStorage.getItem(HEADER_STORAGE_KEY)
    return HEADER_COLORS.includes(value as HeaderColor) ? (value as HeaderColor) : 'navy'
  } catch {
    return 'navy'
  }
}

function applyHeaderColor(color: HeaderColor) {
  const root = document.documentElement
  if (color === 'navy') delete root.dataset.header
  else root.dataset.header = color
  syncThemeColor()
}

export function setHeaderColor(color: HeaderColor) {
  try {
    if (color === 'navy') localStorage.removeItem(HEADER_STORAGE_KEY)
    else localStorage.setItem(HEADER_STORAGE_KEY, color)
  } catch {}
  applyHeaderColor(color)
  window.dispatchEvent(new Event(HEADER_EVENT))
}

function subscribeHeader(callback: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key !== HEADER_STORAGE_KEY) return
    applyHeaderColor(readHeaderColor())
    callback()
  }
  window.addEventListener('storage', onStorage)
  window.addEventListener(HEADER_EVENT, callback)
  return () => {
    window.removeEventListener('storage', onStorage)
    window.removeEventListener(HEADER_EVENT, callback)
  }
}

export function useHeaderColor() {
  return useSyncExternalStore(subscribeHeader, readHeaderColor, () => 'navy' as HeaderColor)
}
