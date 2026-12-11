<script setup lang="ts">
import { computed } from 'vue'
import { formatCurrency } from '@/utils/format'

const props = defineProps<{
  balance: number
  income: number
  expense: number
}>()

/** Gelirin ne kadarının harcandığı (0–100). */
const spentRatio = computed(() =>
  props.income > 0 ? Math.min(100, Math.round((props.expense / props.income) * 100)) : 0,
)
</script>

<template>
  <section class="balance-card" aria-labelledby="balance-label">
    <p id="balance-label" class="label">Toplam bakiye</p>
    <p class="amount tabular" :class="{ negative: balance < 0 }" aria-live="polite">
      {{ formatCurrency(balance) }}
    </p>

    <div class="stats">
      <div class="stat">
        <span class="stat-icon income" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="16" height="16"><path d="M12 19V5m0 0-6 6m6-6 6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" /></svg>
        </span>
        <div>
          <span class="stat-label">Gelir</span>
          <span class="stat-value tabular">{{ formatCurrency(income) }}</span>
        </div>
      </div>
      <div class="stat">
        <span class="stat-icon expense" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="16" height="16"><path d="M12 5v14m0 0 6-6m-6 6-6-6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" /></svg>
        </span>
        <div>
          <span class="stat-label">Gider</span>
          <span class="stat-value tabular">{{ formatCurrency(expense) }}</span>
        </div>
      </div>
    </div>

    <div v-if="income > 0" class="progress">
      <div class="progress-head">
        <span>Gelirin harcanan kısmı</span>
        <span class="tabular">%{{ spentRatio }}</span>
      </div>
      <div
        class="track"
        role="progressbar"
        :aria-valuenow="spentRatio"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-label="Gelirin harcanan yüzdesi"
      >
        <div class="fill" :class="{ warn: spentRatio >= 80 }" :style="{ width: `${spentRatio}%` }" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.balance-card {
  position: relative;
  overflow: hidden;
  padding: 22px;
  border-radius: var(--radius-lg);
  color: #fff;
  background:
    radial-gradient(120% 140% at 100% 0%, rgb(255 255 255 / 0.18), transparent 55%),
    linear-gradient(135deg, #4f46e5 0%, #7c3aed 55%, #9333ea 100%);
  box-shadow: 0 12px 32px rgb(79 70 229 / 0.35);
}
.label {
  margin: 0;
  font-size: 0.875rem;
  opacity: 0.85;
}
.amount {
  margin: 4px 0 18px;
  font-size: clamp(1.9rem, 7vw, 2.4rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.15;
}
.amount.negative {
  color: #fecaca;
}
.stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
.stat {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: var(--radius);
  background: rgb(255 255 255 / 0.12);
  backdrop-filter: blur(4px);
  min-width: 0;
}
.stat > div {
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.stat-icon {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: rgb(255 255 255 / 0.95);
}
.stat-icon.income { color: #16a34a; }
.stat-icon.expense { color: #dc2626; }
.stat-label {
  font-size: 0.75rem;
  opacity: 0.85;
}
.stat-value {
  font-weight: 600;
  font-size: 0.95rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.progress {
  margin-top: 16px;
}
.progress-head {
  display: flex;
  justify-content: space-between;
  font-size: 0.75rem;
  opacity: 0.9;
  margin-bottom: 6px;
}
.track {
  height: 6px;
  border-radius: 999px;
  background: rgb(255 255 255 / 0.2);
  overflow: hidden;
}
.fill {
  height: 100%;
  border-radius: inherit;
  background: #fff;
  transition: width 0.4s ease;
}
.fill.warn {
  background: #fca5a5;
}
</style>
