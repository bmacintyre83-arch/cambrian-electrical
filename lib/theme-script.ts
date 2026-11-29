export const THEME_STORAGE_KEY = 'elec-kit-theme'
export const HEADER_STORAGE_KEY = 'elec-kit-header'

export const HEADER_COLORS = ['navy', 'charcoal', 'copper', 'forest', 'crimson', 'surface'] as const
export type HeaderColor = (typeof HEADER_COLORS)[number]

/**
 * Copies the header's rendered colour into <meta name="theme-color"> so the Android status bar,
 * iOS Safari toolbar and installed Windows title bar match. Colours are normalised to rgb through
 * a canvas because older WebViews don't accept oklch() in theme-color.
 */
const SYNC_THEME_COLOR = `function(){var b=document.querySelector('.brand-bar');var ms=document.querySelectorAll('meta[name="theme-color"]');if(!b||!ms.length)return;var c=document.createElement('canvas').getContext('2d');if(!c)return;c.fillStyle=getComputedStyle(b).backgroundColor;c.fillRect(0,0,1,1);var px=c.getImageData(0,0,1,1).data;for(var i=0;i<ms.length;i++)ms[i].setAttribute('content','rgb('+px[0]+','+px[1]+','+px[2]+')')}`

/** Runs at the start of <body> before paint so the saved theme and header colour apply without a flash. */
export const THEME_BOOT_SCRIPT = `(function(){try{var p=localStorage.getItem('${THEME_STORAGE_KEY}');var d=p==='dark'||(p==='system'&&matchMedia('(prefers-color-scheme: dark)').matches);var r=document.documentElement;r.classList.toggle('dark',d);r.style.colorScheme=d?'dark':'only light';var h=localStorage.getItem('${HEADER_STORAGE_KEY}');if(h&&${JSON.stringify(HEADER_COLORS)}.indexOf(h)>0)r.dataset.header=h;var s=${SYNC_THEME_COLOR};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',s);else s();}catch(e){}})()`
