import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'
import { todayISO } from '@/utils/format'

export type TransactionType = 'income' | 'expense'

export interface Transaction {
  id: string
  title: string
  amount: number
  type: TransactionType
  category: string
  /** ISO tarih (YYYY-MM-DD) */
  date: string
  /** Eklenme zamanı (ms) — aynı gün içindeki sıralama için */
  createdAt: number
}

export type NewTransaction = Omit<Transaction, 'id' | 'createdAt'>

const STORAGE_KEY = 'butcecepte_transactions_v1'

/** v1 kayıtlarında tarih "10.12.2026" biçimindeydi; ISO'ya çevirir. */
function normalize(raw: Partial<Transaction>, index: number): Transaction | null {
  if (!raw || typeof raw.amount !== 'number' || !raw.title) return null
  let date = raw.date ?? todayISO()
  const tr = /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/.exec(date)
  if (tr) date = `${tr[3]}-${tr[2]!.padStart(2, '0')}-${tr[1]!.padStart(2, '0')}`
  return {
    id: raw.id ?? crypto.randomUUID(),
    title: raw.title,
    amount: raw.amount,
    type: raw.type === 'income' ? 'income' : 'expense',
    category: raw.category ?? 'Genel',
    date,
    createdAt: raw.createdAt ?? Date.now() - index,
  }
}

function load(): Transaction[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
    if (!Array.isArray(parsed)) return []
    return parsed.map(normalize).filter((t): t is Transaction => t !== null)
  } catch {
    return []
  }
}

export const useBudgetStore = defineStore('budget', () => {
  const transactions = ref<Transaction[]>(load())

  watch(
    transactions,
    (val) => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(val))
    },
    { deep: true },
  )

  /** En yeni tarih en üstte; aynı günde son eklenen en üstte. */
  const sorted = computed(() =>
    [...transactions.value].sort(
      (a, b) => b.date.localeCompare(a.date) || b.createdAt - a.createdAt,
    ),
  )

  const sum = (type: TransactionType) =>
    transactions.value.filter((t) => t.type === type).reduce((s, t) => s + t.amount, 0)

  const totalIncome = computed(() => sum('income'))
  const totalExpense = computed(() => sum('expense'))
  const balance = computed(() => totalIncome.value - totalExpense.value)

  const expenseByCategory = computed(() => {
    const map = new Map<string, number>()
    for (const t of transactions.value) {
      if (t.type !== 'expense') continue
      map.set(t.category, (map.get(t.category) ?? 0) + t.amount)
    }
    return [...map.entries()]
      .map(([category, amount]) => ({ category, amount }))
      .sort((a, b) => b.amount - a.amount)
  })

  function addTransaction(item: NewTransaction): Transaction {
    const tx: Transaction = { ...item, id: crypto.randomUUID(), createdAt: Date.now() }
    transactions.value.push(tx)
    return tx
  }

  function removeTransaction(id: string): Transaction | undefined {
    const tx = transactions.value.find((t) => t.id === id)
    transactions.value = transactions.value.filter((t) => t.id !== id)
    return tx
  }

  function restoreTransaction(tx: Transaction) {
    if (!transactions.value.some((t) => t.id === tx.id)) transactions.value.push(tx)
  }

  return {
    transactions,
    sorted,
    totalIncome,
    totalExpense,
    balance,
    expenseByCategory,
    addTransaction,
    removeTransaction,
    restoreTransaction,
  }
})
