import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { CSSTransition } from 'react-transition-group'
import styles from './Modal.module.scss'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  children: React.ReactNode
}

export const Modal = ({ isOpen, onClose, children }: ModalProps) => {
  const nodeRef = useRef(null)

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [isOpen, onClose])

  if (typeof document === 'undefined') return null

  return createPortal(
    <CSSTransition
      nodeRef={nodeRef}
      in={isOpen}
      timeout={300}
      classNames={{
        enterDone: styles.overlayEnterDone,
        exit: styles.overlayExit,
      }}
      unmountOnExit
    >
      <div className={styles.overlay} onClick={onClose} ref={nodeRef}>
        <div className={styles.content} onClick={(e) => e.stopPropagation()}>
          <button className={styles.closeBtn} onClick={onClose}></button>
          {children}
        </div>
      </div>
    </CSSTransition>,
    document.body,
  )
}
