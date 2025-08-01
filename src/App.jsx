import React from 'react';
import Card from './components/Card.jsx';
import Card1 from './components/Card1.jsx';
import { useTranslation } from 'react-i18next';

const App = () => {
  const { t, i18n } = useTranslation();

  function dir() {
    const body = document.getElementById('mainBody');
    body.classList.toggle('bg-white');
    body.classList.toggle('bg-black');
    body.classList.toggle('text-black');
    body.classList.toggle('text-white');
  }

  return (
    <div id="mainBody" className="bg-white text-black min-h-screen">
      <div className='p-6  align-center flex'>
        <div>
          <Card />
          <Card1 />
        </div>

        <div className='mb-4 space-x-2 mr-10'>
          <button className='w-[23px] h-[25px] bg-blue-600 rounded-[5px] text-yellow-400' onClick={() => i18n.changeLanguage('ru')}>ru</button>
          <button className='w-[23px] h-[25px] bg-blue-600 rounded-[5px] text-yellow-400' onClick={() => i18n.changeLanguage('en')}>en</button>
          <button className='w-[23px] h-[25px] bg-blue-600 rounded-[5px] text-yellow-400' onClick={() => i18n.changeLanguage('uz')}>uz</button>
        </div>

        <button onClick={dir} className='bg-black text-white w-[110px] h-[40px] px-4 py-2 rounded border-2 border-red-500'>
          {t('DarkMode')}
        </button>
      </div>
    </div>
  );
};

export default App;
