import { Locale } from "@mannisto/astro-i18n/runtime"

export function useI18n(url: URL) {
  return Locale.use({ url } as Parameters<typeof Locale.use>[0]).t
}
