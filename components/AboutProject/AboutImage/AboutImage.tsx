'use client'

import Image from 'next/image'
import styles from './AboutImage.module.scss'

interface AboutImageProps {
  src: string
  alt: string
  title: string
}

export const AboutImage = ({ src, alt, title }: AboutImageProps) => {
  const scrollToTop = () => {
    if (window.scrollbarInstance) {
      window.scrollbarInstance.scrollTo(0, 0, 1000)
    }
  }

  return (
    <div className={styles.imageColumn}>
      <p className={styles.imageTitle}>{title}</p>
      <div className={styles.mainImageWrapper}>
        <div className={styles.blueLogo} onClick={scrollToTop}>
          <div className={styles.logoIcon}></div>
        </div>
        <Image
          src={src}
          alt={alt}
          fill
          sizes='(max-width: 1769px) 45vw, 650px'
          className={styles.mainImage}
        />
      </div>
    </div>
  )
}
