'use client'
import { useState, useRef, useEffect } from 'react'
import styles from './AboutVideo.module.scss'
import Image from 'next/image'
import { Modal } from '@/components/Modal/Modal'

interface AboutVideoProps {
  videoUrl: string
  posterUrl: string
}

export const AboutVideo = ({ videoUrl, posterUrl }: AboutVideoProps) => {
  const [isVideoOpen, setIsVideoOpen] = useState(false)
  const [duration, setDuration] = useState(0)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const handleMetadata = () => {
      setDuration(video.duration)
    }

    if (video.readyState >= 1) {
      handleMetadata()
    } else {
      video.addEventListener('loadedmetadata', handleMetadata)
    }

    return () => {
      video.removeEventListener('loadedmetadata', handleMetadata)
    }
  }, [videoUrl])

  const formatDuration = (sec: number) => {
    if (!sec || sec <= 0) return '0:00'
    const m = Math.floor(sec / 60)
    const s = Math.floor(sec % 60)
    if (m === 0) return `${s} сек.`
    return `${m}:${s < 10 ? '0' : ''}${s} мин.`
  }

  return (
    <div className={styles.wrapper}>
      <video
        ref={videoRef}
        src={videoUrl}
        preload='metadata'
        style={{ display: 'none' }}
      />

      <div className={styles.info}>
        <p className={styles.title}>видео о проекте</p>
        <p className={styles.duration}>{formatDuration(duration)}</p>
      </div>

      <div className={styles.videoLine}></div>

      <div className={styles.preview} onClick={() => setIsVideoOpen(true)}>
        <Image
          src={posterUrl}
          alt='Video preview'
          fill
          sizes='(max-width: 768px) 100vw, 300px'
          style={{ objectFit: 'cover' }}
        />
        <div className={styles.playButton}>Play</div>
      </div>

      <Modal isOpen={isVideoOpen} onClose={() => setIsVideoOpen(false)}>
        <video src={videoUrl} controls autoPlay className={styles.modalVideo} />
      </Modal>
    </div>
  )
}
