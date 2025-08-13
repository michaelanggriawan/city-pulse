import { I18n } from 'i18n-js';
import * as Localization from 'expo-localization';

const i18n = new I18n({
  en: {
    // Navigation
    home: 'Home',
    profile: 'Profile',
    favorites: 'Favorites',
    settings: 'Settings',
    
    // Auth
    login: 'Login',
    signup: 'Sign Up',
    email: 'Email',
    password: 'Password',
    confirmPassword: 'Confirm Password',
    name: 'Name',
    loginSuccess: 'Login successful',
    signupSuccess: 'Sign up successful',
    logout: 'Logout',
    
    // Search
    searchEvents: 'Search Events',
    searchPlaceholder: 'Search for events...',
    cityPlaceholder: 'Enter city...',
    search: 'Search',
    noResults: 'No events found',
    
    // Events
    events: 'Events',
    eventDetails: 'Event Details',
    date: 'Date',
    time: 'Time',
    venue: 'Venue',
    price: 'Price',
    category: 'Category',
    addToFavorites: 'Add to Favorites',
    removeFromFavorites: 'Remove from Favorites',
    buyTickets: 'Buy Tickets',
    
    // Profile
    myProfile: 'My Profile',
    editProfile: 'Edit Profile',
    myFavorites: 'My Favorites',
    language: 'Language',
    english: 'English',
    arabic: 'Arabic',
    biometricLogin: 'Biometric Login',
    enableBiometric: 'Enable Biometric',
    
    // Common
    loading: 'Loading...',
    error: 'Error',
    retry: 'Retry',
    cancel: 'Cancel',
    save: 'Save',
    delete: 'Delete',
    back: 'Back',
    next: 'Next',
    done: 'Done',
  },
  ar: {
    // Navigation
    home: 'الرئيسية',
    profile: 'الملف الشخصي',
    favorites: 'المفضلة',
    settings: 'الإعدادات',
    
    // Auth
    login: 'تسجيل الدخول',
    signup: 'إنشاء حساب',
    email: 'البريد الإلكتروني',
    password: 'كلمة المرور',
    confirmPassword: 'تأكيد كلمة المرور',
    name: 'الاسم',
    loginSuccess: 'تم تسجيل الدخول بنجاح',
    signupSuccess: 'تم إنشاء الحساب بنجاح',
    logout: 'تسجيل الخروج',
    
    // Search
    searchEvents: 'البحث عن الأحداث',
    searchPlaceholder: 'البحث عن الأحداث...',
    cityPlaceholder: 'أدخل المدينة...',
    search: 'بحث',
    noResults: 'لم يتم العثور على أحداث',
    
    // Events
    events: 'الأحداث',
    eventDetails: 'تفاصيل الحدث',
    date: 'التاريخ',
    time: 'الوقت',
    venue: 'المكان',
    price: 'السعر',
    category: 'الفئة',
    addToFavorites: 'إضافة إلى المفضلة',
    removeFromFavorites: 'إزالة من المفضلة',
    buyTickets: 'شراء التذاكر',
    
    // Profile
    myProfile: 'ملفي الشخصي',
    editProfile: 'تعديل الملف الشخصي',
    myFavorites: 'مفضلاتي',
    language: 'اللغة',
    english: 'الإنجليزية',
    arabic: 'العربية',
    biometricLogin: 'تسجيل الدخول البيومتري',
    enableBiometric: 'تفعيل البيومتري',
    
    // Common
    loading: 'جاري التحميل...',
    error: 'خطأ',
    retry: 'إعادة المحاولة',
    cancel: 'إلغاء',
    save: 'حفظ',
    delete: 'حذف',
    back: 'رجوع',
    next: 'التالي',
    done: 'تم',
  },
});

i18n.locale = Localization.getLocales()[0]?.languageCode || 'en';
i18n.enableFallback = true;

export const setLanguage = (language: 'en' | 'ar') => {
  i18n.locale = language;
};

export const getCurrentLanguage = () => {
  return i18n.locale as 'en' | 'ar';
};

export const isRTL = () => {
  return i18n.locale === 'ar';
};

export default i18n;
