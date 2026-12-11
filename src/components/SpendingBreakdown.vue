<script setup lang="ts">
import { computed } from 'vue'
import { findCategory } from '@/constants/categories'
import { formatCurrency } from '@/utils/format'

const props = defineProps<{
  items: { category: string; amount: number }[]
  total: number
}>()

const rows = computed(() =>
  props.items.map((i) => ({
    ...i,
    meta: findCategory(i.category, 'expense'),
    percent: props.total > 0 ? Math.round((i.amount / props.total) * 100) : 0,
  })),
)
</script>

<template>
  <section v-if="rows.length" class="breakdown card" aria-labelledby="breakdown-title">
    <h2 id="breakdown-title" class="title">Harcama dağılımı</h2>

    <div class="stack" aria-hidden="true">
      <span
        v-for="r in rows"
        :key="r.category"
        :style="{ flexGrow: r.amount, background: r.meta.color }"
      />
    </div>

    <ul class="rows">
      <li v-for="r in rows" :key="r.category" class="row">
        <span class="icon" :style="{ background: `color-mix(in srgb, ${r.meta.color} 18%, transparent)` }" aria-hidden="true">
          {{ r.meta.icon }}
        </span>
        <span class="name">{{ r.category }}</span>
        <span class="pct tabular">%{{ r.percent }}</span>
        <span class="value tabular">{{ formatCurrency(r.amount) }}</span>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.breakdown {
  padding: 18px;
}
.title {
  margin: 0 0 14px;
  font-size: 1.05rem;
  font-weight: 650;
}
.stack {
  display: flex;
  gap: 3px;
  height: 10px;
  border-radius: 999px;
  overflow: hidden;
  margin-bottom: 14px;
}
.stack span {
  flex-basis: 0;
  min-width: 4px;
}
.rows {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 10px;
}
.row {
  display: grid;
  grid-template-columns: auto 1fr auto auto;
  align-items: center;
  gap: 10px;
  font-size: 0.9rem;
}
.icon {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 10px;
}
.name {
  font-weight: 500;
}
.pct {
  color: var(--text-muted);
  font-size: 0.8rem;
}
.value {
  font-weight: 600;
  min-width: 90px;
  text-align: right;
}
</style>
