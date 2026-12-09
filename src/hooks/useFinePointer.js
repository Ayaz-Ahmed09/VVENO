import { useState, useEffect } from 'react'

/** True only on devices where hover tricks are honest (and motion is allowed). */
export default function useFinePointer() {
  const [fine, setFine] = useState(false)
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setFine(window.matchMedia('(hover: hover) and (pointer: fine)').matches && !reduced)
  }, [])
  return fine
}
