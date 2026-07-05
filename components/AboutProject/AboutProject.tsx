import { AboutImage } from './AboutImage/AboutImage'
import { AboutText } from './AboutText/AboutText'
import { AboutVideo } from './AboutVideo/AboutVideo'
import styles from './AboutProject.module.scss'
import clsx from 'clsx'

export const AboutProject = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={clsx(styles.content, 'typography')}>
          <AboutImage
            title='о проекте'
            src='/images/about-bg.jpg'
            alt='Зимнее шале'
          />
          <div className={styles.rightColumn}>
            <AboutText
              title={
                <>
                  Уютное и безопасное пространство для счастливой,{' '}
                  <span className={styles.highlight}>
                    спокойной и размеренной жизни
                  </span>
                </>
              }
              description={
                <>
                  <span className={styles.highlight}>
                    Квартиры от 65 до 356 м2 с чистовой отделкой,
                  </span>{' '}
                  балконами, лоджиями и террасами В собственной ЗАКРЫТОЙ
                  охраняемой территориИ.
                </>
              }
            />
            <AboutVideo
              videoUrl='/videos/form.mp4'
              posterUrl='/images/video-poster.jpg'
            />
          </div>
        </div>
      </div>
    </section>
  )
}
