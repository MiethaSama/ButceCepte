<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import { useBudgetStore, type NewTransaction, type Transaction } from '@/stores/budget'
import BalanceCard from '@/components/BalanceCard.vue'
import TransactionForm from '@/components/TransactionForm.vue'
import SpendingBreakdown from '@/components/SpendingBreakdown.vue'
import TransactionList from '@/components/TransactionList.vue'
import UndoToast from '@/components/UndoToast.vue'

const store = useBudgetStore()

const lastRemoved = ref<Transaction | null>(null)
const toastMessage = ref<string | null>(null)
let toastTimer: ReturnType<typeof setTimeout> | undefined

function showToast(message: string) {
  toastMessage.value = message
  clearTimeout(toastTimer)
  toastTimer = setTimeout(closeToast, 5000)
}

function closeToast() {
  toastMessage.value = null
  lastRemoved.value = null
}

function handleAdd(tx: NewTransaction) {
  store.addTransaction(tx)
}

function handleRemove(id: string) {
  const removed = store.removeTransaction(id)
  if (!removed) return
  lastRemoved.value = removed
  showToast(`“${removed.title}” silindi`)
}

function handleUndo() {
  if (lastRemoved.value) store.restoreTransaction(lastRemoved.value)
  clearTimeout(toastTimer)
  closeToast()
}

onBeforeUnmount(() => clearTimeout(toastTimer))
</script>

<template>
  <div class="shell">
    <header class="topbar">
      <div class="brand">
        <span class="logo" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="20" height="20"><path d="M3 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1h1a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-1v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Zm13 4a1.5 1.5 0 1 0 0 3h3v-3h-3Z" fill="currentColor" /></svg>
        </span>
        <h1>BütçeCepte</h1>
      </div>
      <p class="tagline">Gelir ve giderlerini tek bakışta gör</p>
    </header>

    <main class="layout">
      <div class="col">
        <BalanceCard
          :balance="store.balance"
          :income="store.totalIncome"
          :expense="store.totalExpense"
        />
        <TransactionForm @submit="handleAdd" />
      </div>
      <div class="col">
        <SpendingBreakdown :items="store.expenseByCategory" :total="store.totalExpense" />
        <TransactionList :transactions="store.sorted" @remove="handleRemove" />
      </div>
    </main>

    <UndoToast :message="toastMessage" @undo="handleUndo" @close="closeToast" />
  </div>
</template>

<style scoped>
.shell {
  max-width: 1080px;
  margin: 0 auto;
  padding:
    calc(16px + env(safe-area-inset-top))
    calc(16px + env(safe-area-inset-right))
    calc(96px + env(safe-area-inset-bottom))
    calc(16px + env(safe-area-inset-left));
}
.topbar {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 4px 16px;
  margin-bottom: 18px;
}
.brand {
  display: flex;
  align-items: center;
  gap: 10px;
}
.logo {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 11px;
  color: #fff;
  background: linear-gradient(135deg, #4f46e5, #9333ea);
  align-self: center;
}
h1 {
  margin: 0;
  font-size: 1.35rem;
  font-weight: 750;
  letter-spacing: -0.02em;
}
.tagline {
  margin: 0;
  font-size: 0.875rem;
  color: var(--text-muted);
}
.layout {
  display: grid;
  gap: 16px;
}
.col {
  display: grid;
  gap: 16px;
  align-content: start;
  min-width: 0;
}

@media (min-width: 880px) {
  .shell {
    padding-top: calc(28px + env(safe-area-inset-top));
  }
  .layout {
    grid-template-columns: minmax(340px, 400px) 1fr;
    gap: 20px;
    align-items: start;
  }
  .layout > .col:first-child {
    position: sticky;
    top: 20px;
  }
}
</style>
