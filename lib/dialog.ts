/**
 * <dialog> showModal()/close() are missing on iOS/iPadOS Safari before 15.4 and some older
 * Android WebViews; calling them there throws and the menu never opens. Fall back to the
 * `open` attribute (globals.css hides closed dialogs in that case).
 */
export function openDialog(dialog: HTMLDialogElement | null) {
  if (!dialog) return
  if (typeof dialog.showModal === 'function') dialog.showModal()
  else dialog.setAttribute('open', '')
}

export function closeDialog(dialog: HTMLDialogElement | null) {
  if (!dialog) return
  if (typeof dialog.close === 'function') dialog.close()
  else dialog.removeAttribute('open')
}
