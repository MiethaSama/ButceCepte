import type { TransactionType } from '@/stores/budget'

export interface Category {
  label: string
  icon: string
  color: string
}

export const EXPENSE_CATEGORIES: Category[] = [
  { label: 'Market', icon: '🛒', color: '#f59e0b' },
  { label: 'Yeme-İçme', icon: '🍽️', color: '#f97316' },
  { label: 'Ulaşım', icon: '🚌', color: '#3b82f6' },
  { label: 'Fatura', icon: '💡', color: '#eab308' },
  { label: 'Kira', icon: '🏠', color: '#8b5cf6' },
  { label: 'Sağlık', icon: '💊', color: '#ec4899' },
  { label: 'Eğlence', icon: '🎬', color: '#14b8a6' },
  { label: 'Giyim', icon: '👕', color: '#6366f1' },
  { label: 'Genel', icon: '📦', color: '#64748b' },
]

export const INCOME_CATEGORIES: Category[] = [
  { label: 'Maaş', icon: '💼', color: '#10b981' },
  { label: 'Ek Gelir', icon: '💸', color: '#22c55e' },
  { label: 'Yatırım', icon: '📈', color: '#0ea5e9' },
  { label: 'Hediye', icon: '🎁', color: '#d946ef' },
  { label: 'Genel', icon: '📦', color: '#64748b' },
]

const FALLBACK: Category = { label: 'Genel', icon: '📦', color: '#64748b' }

export function categoriesFor(type: TransactionType): Category[] {
  return type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES
}

export function findCategory(label: string, type: TransactionType): Category {
  return categoriesFor(type).find((c) => c.label === label) ?? { ...FALLBACK, label }
}
