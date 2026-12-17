import { useEffect, type RefObject } from 'react'

/** Light dismiss fallback for browsers without <dialog closedby> (Safari). */
export function useLightDismiss(ref: RefObject<HTMLDialogElement | null>) {
  useEffect(() => {
    const dialog = ref.current
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return
    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect()
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom
    }
    let pressed = false
    const down = (e: PointerEvent) => { pressed = outside(e) }
    const up = (e: PointerEvent) => { if (pressed && outside(e)) dialog.close() }
    dialog.addEventListener('pointerdown', down)
    dialog.addEventListener('pointerup', up)
    return () => {
      dialog.removeEventListener('pointerdown', down)
      dialog.removeEventListener('pointerup', up)
    }
  }, [ref])
}

export const closedByAny = { closedby: 'any' } as Record<string, string>
