// Page titles read as "Page — Hossam Hassan"; the home page keeps the default.
export function usePageTitle() {
  const { t } = useI18n()

  return (title?: string) =>
    title ? `${title} — ${t('site.name')}` : `${t('site.name')} — ${t('site.role')}`
}
