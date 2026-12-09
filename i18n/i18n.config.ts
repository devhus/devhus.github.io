// Anything missing in Arabic falls back to English rather than showing a key.
export default defineI18nConfig(() => ({
  legacy: false,
  fallbackLocale: 'en'
}))
