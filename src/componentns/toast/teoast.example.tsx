import { useCallback, useRef } from 'react'
import type { Toast } from './toast.vanila'

export default function VanillaToastExample() {
  const toastRef = useRef<Toast | null>(null)
  const messageCount = useRef(0)

  const initToastRef = useCallback((root: HTMLDivElement | null) => {
    if (!root) return

    let cancelled = false

    import('./toast.vanila').then(({ Toast }) => {
      if (cancelled) return

      const toast = new Toast({ root })
      toast.render()
      toastRef.current = toast
    })

    return () => {
      cancelled = true
      toastRef.current?.destroy()
      toastRef.current = null
    }
  }, [])

  const handleShow = () => {
    const toast = toastRef.current
    if (!toast) return

    const number = ++messageCount.current
    toast.toast({
      id: `toast-example-${toast.id}-${number}`,
      text: `Vanilla Toast: ${number}`,
    })
  }

  return (
    <div>
      <button type="button" onClick={handleShow}>
        Show Vanilla Toast
      </button>
      <div ref={initToastRef} />
    </div>
  )
}
