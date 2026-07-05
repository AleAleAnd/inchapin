import { ReactNode } from 'react'
import styles from './AboutText.module.scss'

interface AboutTextProps {
  title: ReactNode
  description: ReactNode
}

export const AboutText = ({ title, description }: AboutTextProps) => {
  return (
    <>
      <div className={styles.blueLine} />
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.description}>{description}</p>
    </>
  )
}
