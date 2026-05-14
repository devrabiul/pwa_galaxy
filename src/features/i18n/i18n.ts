import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import HttpBackend from 'i18next-http-backend'

const RTL_LANGS = ['ar', 'he', 'fa', 'ur']

i18n
  .use(HttpBackend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
    supportedLngs: ['en', 'bn', 'ar', 'fr', 'hi'],
    defaultNS: 'common',
    ns: ['common'],
    backend: {
      loadPath: '/locales/{{lng}}/{{ns}}.json',
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
      lookupLocalStorage: 'pwa_galaxy_lang',
    },
    interpolation: {
      escapeValue: false,
    },
  })

// Apply direction & lang attribute whenever the language changes
i18n.on('languageChanged', (lng) => {
  const dir = RTL_LANGS.some((rtl) => lng.startsWith(rtl)) ? 'rtl' : 'ltr'
  document.documentElement.dir = dir
  document.documentElement.lang = lng
})

export default i18n
