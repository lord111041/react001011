import React from 'react'
import { useTranslation } from 'react-i18next'

const Card = () => {
  const { t } = useTranslation()

  return (
    <div className='flex align-center'>
      <h1 className='text-2xl font-bold'>{t('header.logo')}</h1>
      <ul className='flex gap-20 ml-180 mr-10 font-medium'>
        <li>{t('header.home')}</li>
        <li>{t('header.about')}</li>
        <li>{t('header.portfolio')}</li>
      </ul>
    </div>
  )
}

export default Card
