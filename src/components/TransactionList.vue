<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Transaction } from '@/stores/budget'
import { findCategory } from '@/constants/categories'
import { formatCurrency, formatDayLabel } from '@/utils/format'

const props = defineProps<{ transactions: Transaction[] }>()
const emit = defineEmits<{ remove: [id: string] }>()

type Filter = 'all' | 'income' | 'expense'
const filter = ref<Filter>('all')
const query = ref('')

const filters: { value: Filter; label: string }[] = [
  { value: 'all', label: 'Tümü' },
  { value: 'income', label: 'Gelir' },
  { value: 'expense', label: 'Gider' },
]

const filtered = computed(() => {
  const q = query.value.trim().toLocaleLowerCase('tr-TR')
  return props.transactions.filter(
    (t) =>
      (filter.value === 'all' || t.type === filter.value) &&
      (!q ||
        t.title.toLocaleLowerCase('tr-TR').includes(q) ||
        t.category.toLocaleLowerCase('tr-TR').includes(q)),
  )
})

const groups = computed(() => {
  const map = new Map<string, Transaction[]>()
  for (const t of filtered.value) {
    const list = map.get(t.date)
    if (list) list.push(t)
    else map.set(t.date, [t])
  }
  return [...map.entries()].map(([date, items]) => ({
    date,
    label: formatDayLabel(date),
    net: items.reduce((s, t) => s + (t.type === 'income' ? t.amount : -t.amount), 0),
    items,
  }))
})
</script>

<template>
  <section class="history card" aria-labelledby="history-title">
    <header class="head">
      <h2 id="history-title" class="title">
        İşlem geçmişi
        <span v-if="transactions.length" class="count">{{ transactions.length }}</span>
      </h2>
    </header>

    <div v-if="transactions.length" class="toolbar">
      <div class="tabs" role="tablist" aria-label="İşlemleri filtrele">
        <button
          v-for="f in filters"
          :key="f.value"
          type="button"
          role="tab"
          class="tab"
          :aria-selected="filter === f.value"
          @click="filter = f.value"
        >
          {{ f.label }}
        </button>
      </div>
      <label class="search">
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2" /><path d="m20 20-3.5-3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" /></svg>
        <span class="sr-only">İşlem ara</span>
        <input v-model="query" type="search" placeholder="Ara…" />
      </label>
    </div>

    <!-- Hiç işlem yok -->
    <div v-if="!transactions.length" class="empty">
      <div class="empty-art" aria-hidden="true">💰</div>
      <p class="empty-title">Henüz işlem yok</p>
      <p class="empty-text">İlk gelir veya giderinizi ekleyerek bütçenizi takip etmeye başlayın.</p>
    </div>

    <!-- Filtre sonucu boş -->
    <div v-else-if="!groups.length" class="empty">
      <div class="empty-art" aria-hidden="true">🔍</div>
      <p class="empty-title">Sonuç bulunamadı</p>
      <p class="empty-text">Farklı bir arama veya filtre deneyin.</p>
    </div>

    <div v-else class="groups">
      <section v-for="g in groups" :key="g.date" class="group">
        <h3 class="group-head">
          <span>{{ g.label }}</span>
          <span class="tabular" :class="g.net >= 0 ? 'pos' : 'neg'">
            {{ g.net >= 0 ? '+' : '−' }}{{ formatCurrency(Math.abs(g.net)) }}
          </span>
        </h3>
        <TransitionGroup tag="ul" name="row" class="list">
          <li v-for="item in g.items" :key="item.id" class="item">
            <span
              class="icon"
              :style="{ background: `color-mix(in srgb, ${findCategory(item.category, item.type).color} 18%, transparent)` }"
              aria-hidden="true"
            >
              {{ findCategory(item.category, item.type).icon }}
            </span>
            <div class="info">
              <span class="name">{{ item.title }}</span>
              <span class="meta">{{ item.category }}</span>
            </div>
            <span class="amount tabular" :class="item.type">
              {{ item.type === 'income' ? '+' : '−' }}{{ formatCurrency(item.amount) }}
            </span>
            <button
              type="button"
              class="delete"
              :aria-label="`${item.title} işlemini sil`"
              title="Sil"
              @click="emit('remove', item.id)"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-12M9 7V4h6v3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </button>
          </li>
        </TransitionGroup>
      </section>
    </div>
  </section>
</template>

<style scoped>
.history {
  padding: 18px;
}
.head {
  margin-bottom: 14px;
}
.title {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  font-size: 1.05rem;
  font-weight: 650;
}
.count {
  padding: 1px 8px;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--primary);
  background: var(--primary-soft);
}
.toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 16px;
}
.tabs {
  display: flex;
  padding: 3px;
  border-radius: var(--radius-sm);
  background: var(--surface-2);
}
.tab {
  min-height: 34px;
  padding: 0 14px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-muted);
}
.tab[aria-selected='true'] {
  background: var(--surface);
  color: var(--text);
  box-shadow: 0 1px 3px rgb(0 0 0 / 0.15);
}
.search {
  flex: 1;
  min-width: 140px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 12px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--surface-2);
  color: var(--text-muted);
}
.search:focus-within {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px var(--primary-soft);
}
.search input {
  flex: 1;
  min-width: 0;
  min-height: 38px;
  border: 0;
  background: transparent;
  outline: none;
  color: var(--text);
}
.groups {
  display: grid;
  gap: 18px;
}
.group-head {
  display: flex;
  justify-content: space-between;
  margin: 0 0 8px;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--text-muted);
  text-transform: none;
}
.pos { color: var(--income); }
.neg { color: var(--expense); }
.list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 4px;
}
.item {
  display: grid;
  grid-template-columns: auto 1fr auto auto;
  align-items: center;
  gap: 12px;
  padding: 10px 6px 10px 10px;
  border-radius: var(--radius);
  transition: background 0.15s;
}
.item:hover {
  background: var(--surface-2);
}
.icon {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  font-size: 1.15rem;
}
.info {
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.name {
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.meta {
  font-size: 0.8rem;
  color: var(--text-muted);
}
.amount {
  font-weight: 650;
  white-space: nowrap;
}
.amount.income { color: var(--income); }
.amount.expense { color: var(--expense); }
.delete {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: var(--text-muted);
  opacity: 0.7;
  transition: background 0.15s, color 0.15s, opacity 0.15s;
}
.delete:hover,
.delete:focus-visible {
  opacity: 1;
  color: var(--danger);
  background: var(--expense-soft);
}
.empty {
  display: grid;
  justify-items: center;
  padding: 32px 16px;
  text-align: center;
}
.empty-art {
  display: grid;
  place-items: center;
  width: 64px;
  height: 64px;
  margin-bottom: 12px;
  border-radius: 50%;
  font-size: 1.8rem;
  background: var(--primary-soft);
}
.empty-title {
  margin: 0 0 4px;
  font-weight: 650;
}
.empty-text {
  margin: 0;
  max-width: 280px;
  font-size: 0.9rem;
  color: var(--text-muted);
}

.row-enter-active,
.row-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}
.row-enter-from {
  opacity: 0;
  transform: translateY(-6px);
}
.row-leave-to {
  opacity: 0;
  transform: translateX(16px);
}

@media (max-width: 420px) {
  .item {
    gap: 10px;
  }
  .amount {
    font-size: 0.9rem;
  }
}
</style>
