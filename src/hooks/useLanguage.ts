import { useState, useEffect } from 'react';
import { storage } from '../utils/storage';
import { setLanguage, getCurrentLanguage, isRTL } from '../utils/localization';

export const useLanguage = () => {
  const [currentLanguage, setCurrentLanguageState] = useState<'en' | 'ar'>('en');
  const [isRTLState, setIsRTLState] = useState(false);

  useEffect(() => {
    loadLanguage();
  }, []);

  const loadLanguage = async () => {
    try {
      const savedLanguage = await storage.getLanguage();
      setLanguage(savedLanguage);
      setCurrentLanguageState(savedLanguage);
      setIsRTLState(savedLanguage === 'ar');
    } catch (error) {
      console.error('Error loading language:', error);
      // Default to English
      setLanguage('en');
      setCurrentLanguageState('en');
      setIsRTLState(false);
    }
  };

  const changeLanguage = async (language: 'en' | 'ar') => {
    try {
      setLanguage(language);
      setCurrentLanguageState(language);
      setIsRTLState(language === 'ar');
      await storage.saveLanguage(language);
    } catch (error) {
      console.error('Error changing language:', error);
    }
  };

  const toggleLanguage = async () => {
    const newLanguage = currentLanguage === 'en' ? 'ar' : 'en';
    await changeLanguage(newLanguage);
  };

  return {
    currentLanguage,
    isRTL: isRTLState,
    changeLanguage,
    toggleLanguage,
  };
};
