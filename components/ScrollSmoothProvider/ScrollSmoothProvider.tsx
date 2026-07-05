'use client'

import { useEffect, useRef } from 'react'
import Scrollbar from 'smooth-scrollbar'

declare global {
  interface Window {
    scrollbarInstance?: Scrollbar
  }
}

export default function ScrollSmoothProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = scrollContainerRef.current
    if (!container) return

    const scrollbar = Scrollbar.init(container, {
      damping: 0.01,
      alwaysShowTracks: false,
      delegateTo: document,
    })

    window.scrollbarInstance = scrollbar

    return () => {
      if (Scrollbar.get(container)) {
        Scrollbar.destroy(container)
        window.scrollbarInstance = undefined
      }
    }
  }, [])

  return (
    <div ref={scrollContainerRef} className='smooth-scroll-viewport'>
      {children}
    </div>
  )
}
