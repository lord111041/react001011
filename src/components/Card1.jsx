import React from 'react'
import Card from "./Card.jsx"
import img from "../assets/img.png"
import { useTranslation } from 'react-i18next';


const Card1 = () => {
  const { t } = useTranslation()
  
  return (
    <div className=' h-[670px] flex'>
      <div className='flex-col mt-[200px]'>
        <h1 className='mb-[30px] text-2xl'>{t('section.Work that we produce for our clients')}</h1>
        <p className='mb-[100px]'>{t('section.loremText')}</p>
        <button className='bg-green-500 w-[200px] h-[40px] rounded-2xl text-white border-2 border-red-500'>{t('section.Get more details')}</button>
      </div>
      <img src={img} alt="" className='rounded-2xl w-[700px] h-[400px] mt-[120px] mr-[-200px]'/>
    </div>
  )
}

export default Card1
