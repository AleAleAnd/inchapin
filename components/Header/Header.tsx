import styles from './Header.module.scss'
import { MenuBurger } from './MenuBurger/MenuBurger'
import { ApartSelect } from './ApartSelect/ApartSelect'
import { Logo } from './Logo/Logo'
import { Contacts } from './Contacts/Contacts'
import clsx from 'clsx'

export const Header = () => {
  const apartmentOptions = [
    { value: '1', label: 'Квартира №1' },
    { value: '2', label: 'Квартира №2' },
    { value: '3', label: 'Квартира №3' },
    { value: '4', label: 'Квартира №4' },
  ]

  return (
    <header className={clsx(styles.header, 'typography')}>
      <div className={styles.leftGroup}>
        <MenuBurger />
        <ApartSelect options={apartmentOptions} />
      </div>

      <Logo />

      <div className={styles.rightGroup}>
        <Contacts phone='+74955272121' phoneDisplay='+7 495 527 21 21' />
      </div>
    </header>
  )
}
