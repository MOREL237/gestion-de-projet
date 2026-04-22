import { useTranslation } from 'react-i18next';

export function useLanguage() {
  const { i18n, t } = useTranslation();
  
  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    localStorage.setItem('language', lng);
  };
  
  const currentLanguage = i18n.language;
  const isFrench = currentLanguage === 'fr';
  const isEnglish = currentLanguage === 'en';
  
  return {
    t,
    currentLanguage,
    changeLanguage,
    isFrench,
    isEnglish,
  };
}