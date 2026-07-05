'use client'
import { useState } from 'react'
import styles from './Contacts.module.scss'
import { PhoneIcon } from '@/components/PhoneIcon/PhoneIcon'
import { Modal } from '@/components/Modal/Modal'
import { ContactForm } from '@/components/Form/ContactForm'

interface ContactsProps {
  phone: string
  phoneDisplay: string
}

export const Contacts = ({ phone, phoneDisplay }: ContactsProps) => {
  const [isFormOpen, setIsFormOpen] = useState(false)

  return (
    <div className={styles.contacts}>
      <div className={styles.phoneMask}>
        <a
          className={styles.phone}
          href={`tel:${phone}`}
          style={{ '--phone-text': `"${phoneDisplay}"` } as React.CSSProperties}
        >
          <span className={styles.phoneNumber}>{phoneDisplay}</span>
          <PhoneIcon className={styles.phoneIcon} />
        </a>
      </div>

      <div className={styles.callbackMask}>
        <button
          className={styles.callbackBtn}
          onClick={() => setIsFormOpen(true)}
        >
          заказать звонок
        </button>
      </div>

      <Modal isOpen={isFormOpen} onClose={() => setIsFormOpen(false)}>
        <ContactForm />
      </Modal>
    </div>
  )
}
