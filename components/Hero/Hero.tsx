import { HeroBackground } from './HeroBackground/HeroBackground'
import { HeroTitle } from './HeroTitle/HeroTitle'
import styles from './Hero.module.scss'

export const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <HeroBackground
          src='/images/hero-bg.jpg'
          alt='Дом бизнес-класса INCHAPIN'
        />
        <HeroTitle
          subtitle={
            <>
              дом бизнес-класса
              <br />
              для ценителей роскоши
            </>
          }
          title='INCHAPIN'
        />
      </div>
    </section>
  )
}
