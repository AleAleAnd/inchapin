'use client'
import { useId, useState } from 'react'
import Select, {
  components,
  PlaceholderProps,
  StylesConfig,
} from 'react-select'
import styles from './ApartSelect.module.scss'

interface Option {
  value: string
  label: string
}

interface ApartSelectProps {
  options: Option[]
}

const CustomPlaceholder = (props: PlaceholderProps<Option>) => {
  return (
    <components.Placeholder {...props}>
      <span className={styles.textAnimate}>{props.children}</span>
    </components.Placeholder>
  )
}

export const ApartSelect = ({ options }: ApartSelectProps) => {
  const instanceId = useId()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const customStyles: StylesConfig<Option, false> = {
    control: (provided) => ({
      ...provided,
      backgroundColor: 'var(--color-accent)',
      borderRadius: '100px',
      padding: '0 10px',
      border: 'none',
      boxShadow: 'none',
      cursor: 'pointer',
      minHeight: '40px',
    }),
    singleValue: (provided) => ({
      ...provided,
      color: '#ffffff',
      textTransform: 'uppercase',
      fontSize: '14px',
      fontWeight: 500,
    }),
    placeholder: (provided) => ({
      ...provided,
      color: '#ffffff',
    }),
    indicatorSeparator: () => ({ display: 'none' }),
    dropdownIndicator: (provided) => ({
      ...provided,
      color: '#ffffff',
      fontSize: '14px',
      '&:hover': { color: '#ffffff' },
    }),
  }

  return (
    <div className={`${styles.wrapper} ${isMenuOpen ? styles.active : ''}`}>
      <Select
        instanceId={instanceId}
        options={options}
        placeholder='выбрать квартиру'
        classNamePrefix='apart-select'
        components={{ Placeholder: CustomPlaceholder }}
        isSearchable={false}
        onMenuOpen={() => setIsMenuOpen(true)}
        onMenuClose={() => setIsMenuOpen(false)}
        styles={customStyles}
      />
    </div>
  )
}
