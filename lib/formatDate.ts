/**
 * Format a date for display. Uses the calendar date (year, month, day) so the
 * same day is shown in all timezones. Avoids UTC midnight being displayed
 * as the previous day in US timezones (e.g. 2025-02-15 showing as Feb 14).
 */
export function formatDate(date: string, locale = 'en-US'): string {
  const options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }
  const dateStr = typeof date === 'string' ? date : String(date)
  const datePart = dateStr.split('T')[0]
  if (datePart && /^\d{4}-\d{2}-\d{2}$/.test(datePart)) {
    const [y, m, d] = datePart.split('-').map(Number)
    const localDate = new Date(y, m - 1, d)
    return localDate.toLocaleDateString(locale, options)
  }
  return new Date(date).toLocaleDateString(locale, options)
}

/** Calendar date as YYYY-MM-DD for list rows. Does not change stored post dates. */
export function formatDateIso(date: string): string {
  const dateStr = typeof date === 'string' ? date : String(date)
  const datePart = dateStr.split('T')[0]
  if (datePart && /^\d{4}-\d{2}-\d{2}$/.test(datePart)) {
    return datePart
  }
  const parsed = new Date(date)
  if (Number.isNaN(parsed.getTime())) return dateStr
  const y = parsed.getFullYear()
  const m = String(parsed.getMonth() + 1).padStart(2, '0')
  const d = String(parsed.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function formatReadTime(readingTime?: { minutes?: number; text?: string } | null): string {
  if (!readingTime) return ''
  const minutes = Math.max(1, Math.round(readingTime.minutes || 0))
  return `${minutes} min read`
}
