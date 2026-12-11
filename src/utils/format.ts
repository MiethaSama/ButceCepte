const currencyFormatter = new Intl.NumberFormat('tr-TR', {
  style: 'currency',
  currency: 'TRY',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

export function formatCurrency(value: number): string {
  return currencyFormatter.format(value)
}

/** "1.250,50" veya "1250.5" gibi girdileri sayıya çevirir. Geçersizse null döner. */
export function parseAmount(raw: string): number | null {
  let s = raw.trim().replace(/\s|₺/g, '')
  if (!s) return null
  const lastComma = s.lastIndexOf(',')
  const lastDot = s.lastIndexOf('.')
  if (lastComma > lastDot) {
    // Türkçe biçim: nokta binlik, virgül ondalık
    s = s.replace(/\./g, '').replace(',', '.')
  } else if (lastDot > -1 && lastComma > -1) {
    // İngilizce biçim: virgül binlik
    s = s.replace(/,/g, '')
  } else if (lastDot > -1 && /^\d{1,3}(\.\d{3})+$/.test(s)) {
    // "1.250" -> binlik ayırıcı
    s = s.replace(/\./g, '')
  }
  if (!/^\d+(\.\d{1,2})?$/.test(s)) return null
  const n = Number(s)
  return Number.isFinite(n) && n > 0 ? Math.round(n * 100) / 100 : null
}

export function todayISO(): string {
  const d = new Date()
  const offset = d.getTimezoneOffset() * 60_000
  return new Date(d.getTime() - offset).toISOString().slice(0, 10)
}

export function formatDayLabel(iso: string): string {
  const today = todayISO()
  const y = new Date(`${today}T00:00:00Z`)
  y.setUTCDate(y.getUTCDate() - 1)
  const yesterday = y.toISOString().slice(0, 10)
  if (iso === today) return 'Bugün'
  if (iso === yesterday) return 'Dün'
  const date = new Date(`${iso}T00:00:00`)
  const sameYear = iso.slice(0, 4) === today.slice(0, 4)
  return date.toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'long',
    weekday: 'long',
    ...(sameYear ? {} : { year: 'numeric' }),
  })
}
