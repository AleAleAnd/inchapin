import React from 'react'
import styles from './SubmitButton.module.scss'

interface SubmitButtonProps {
  isSubmitting: boolean
  label: string
}

export const SubmitButton = ({ isSubmitting, label }: SubmitButtonProps) => {
  return (
    <button
      type='submit'
      disabled={isSubmitting}
      className={styles.button}
      style={{ '--btn-text': `"${label}"` } as React.CSSProperties}
    >
      <div className={styles.buttonMask}>
        <span>{isSubmitting ? 'Отправка...' : label}</span>
      </div>
    </button>
  )
}
