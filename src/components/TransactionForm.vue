<script setup lang="ts">
import { computed, ref, watch, useTemplateRef } from 'vue'
import type { NewTransaction, TransactionType } from '@/stores/budget'
import { categoriesFor } from '@/constants/categories'
import { parseAmount, todayISO } from '@/utils/format'

const emit = defineEmits<{ submit: [tx: NewTransaction] }>()

const type = ref<TransactionType>('expense')
const amountRaw = ref('')
const title = ref('')
const category = ref('Market')
const date = ref(todayISO())
const submitted = ref(false)

const amountInput = useTemplateRef<HTMLInputElement>('amountInput')

const categories = computed(() => categoriesFor(type.value))

watch(type, (t) => {
  category.value = categoriesFor(t)[0]!.label
})

const amount = computed(() => parseAmount(amountRaw.value))
const amountError = computed(() => {
  if (!submitted.value) return ''
  if (!amountRaw.value.trim()) return 'Tutar girin.'
  if (amount.value === null) return 'Geçerli bir tutar girin (örn. 150,75).'
  return ''
})
const titleError = computed(() =>
  submitted.value && !title.value.trim() ? 'Kısa bir açıklama yazın.' : '',
)

function onSubmit() {
  submitted.value = true
  if (amountError.value || titleError.value || amount.value === null) {
    if (amountError.value) amountInput.value?.focus()
    return
  }
  emit('submit', {
    title: title.value.trim(),
    amount: amount.value,
    type: type.value,
    category: category.value,
    date: date.value || todayISO(),
  })
  amountRaw.value = ''
  title.value = ''
  submitted.value = false
  amountInput.value?.focus()
}
</script>

<template>
  <form class="form card" novalidate aria-labelledby="form-title" @submit.prevent="onSubmit">
    <h2 id="form-title" class="title">Yeni işlem</h2>

    <div class="segmented" role="radiogroup" aria-label="İşlem türü">
      <label class="seg" :class="{ active: type === 'expense', expense: true }">
        <input v-model="type" class="sr-only" type="radio" name="type" value="expense" />
        Gider
      </label>
      <label class="seg" :class="{ active: type === 'income', income: true }">
        <input v-model="type" class="sr-only" type="radio" name="type" value="income" />
        Gelir
      </label>
    </div>

    <div class="field">
      <label for="amount">Tutar</label>
      <div class="amount-wrap" :class="[type, { invalid: amountError }]">
        <span class="currency" aria-hidden="true">₺</span>
        <input
          id="amount"
          ref="amountInput"
          v-model="amountRaw"
          class="amount-input tabular"
          type="text"
          inputmode="decimal"
          autocomplete="off"
          placeholder="0,00"
          :aria-invalid="!!amountError"
          aria-describedby="amount-error"
        />
      </div>
      <p id="amount-error" class="error" role="alert">{{ amountError }}</p>
    </div>

    <div class="field">
      <label for="title">Açıklama</label>
      <input
        id="title"
        v-model="title"
        class="input"
        :class="{ invalid: titleError }"
        type="text"
        maxlength="60"
        autocomplete="off"
        :placeholder="type === 'expense' ? 'örn. Haftalık market' : 'örn. Aralık maaşı'"
        :aria-invalid="!!titleError"
        aria-describedby="title-error"
      />
      <p id="title-error" class="error" role="alert">{{ titleError }}</p>
    </div>

    <fieldset class="field">
      <legend>Kategori</legend>
      <div class="chips">
        <label
          v-for="c in categories"
          :key="c.label"
          class="chip"
          :class="{ active: category === c.label }"
          :style="{ '--chip': c.color }"
        >
          <input v-model="category" class="sr-only" type="radio" name="category" :value="c.label" />
          <span aria-hidden="true">{{ c.icon }}</span>
          {{ c.label }}
        </label>
      </div>
    </fieldset>

    <div class="field">
      <label for="date">Tarih</label>
      <input id="date" v-model="date" class="input" type="date" :max="todayISO()" />
    </div>

    <button type="submit" class="submit" :class="type">
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" /></svg>
      {{ type === 'expense' ? 'Gider ekle' : 'Gelir ekle' }}
    </button>
  </form>
</template>

<style scoped>
.form {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 14px;
  padding: 18px;
}
.title {
  margin: 0;
  font-size: 1.05rem;
  font-weight: 650;
}
.segmented {
  display: grid;
  grid-template-columns: 1fr 1fr;
  padding: 4px;
  border-radius: var(--radius);
  background: var(--surface-2);
}
.seg {
  display: grid;
  place-items: center;
  min-height: 40px;
  border-radius: var(--radius-sm);
  font-weight: 600;
  color: var(--text-muted);
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
}
.seg:has(:focus-visible) {
  outline: 2px solid var(--focus);
  outline-offset: -2px;
}
.seg.active.expense { background: var(--expense-soft); color: var(--expense); }
.seg.active.income { background: var(--income-soft); color: var(--income); }

.field {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 6px;
  margin: 0;
  padding: 0;
  border: 0;
  min-width: 0;
}
.field > label,
legend {
  padding: 0;
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--text-muted);
}
legend {
  margin-bottom: 6px;
}
.input,
.amount-wrap {
  width: 100%;
  min-height: 46px;
  padding: 0 14px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--surface-2);
  transition: border-color 0.15s, box-shadow 0.15s;
}
.input:focus,
.amount-wrap:focus-within {
  outline: none;
  border-color: var(--primary);
  box-shadow: 0 0 0 3px var(--primary-soft);
}
.invalid,
.amount-wrap.invalid {
  border-color: var(--danger);
}
.amount-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 58px;
}
.currency {
  font-size: 1.4rem;
  font-weight: 600;
  color: var(--text-muted);
}
.amount-wrap.expense .currency { color: var(--expense); }
.amount-wrap.income .currency { color: var(--income); }
.amount-input {
  flex: 1;
  width: 0;
  min-width: 0;
  border: 0;
  background: transparent;
  font-size: 1.6rem;
  font-weight: 650;
  outline: none;
}
.amount-input::placeholder,
.input::placeholder {
  color: var(--text-muted);
  opacity: 0.6;
}
input[type='date'] {
  color-scheme: inherit;
}
.error {
  margin: 0;
  min-height: 0;
  font-size: 0.8rem;
  color: var(--danger);
}
.error:empty {
  display: none;
}
.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 38px;
  padding: 0 12px;
  border: 1px solid var(--border);
  border-radius: 999px;
  font-size: 0.875rem;
  background: var(--surface);
  cursor: pointer;
  transition: border-color 0.15s, background 0.15s;
  user-select: none;
}
.chip:hover {
  border-color: color-mix(in srgb, var(--chip) 60%, var(--border));
}
.chip.active {
  border-color: var(--chip);
  background: color-mix(in srgb, var(--chip) 16%, transparent);
  font-weight: 600;
}
.chip:has(:focus-visible) {
  outline: 2px solid var(--focus);
  outline-offset: 2px;
}
.submit {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 50px;
  border: 0;
  border-radius: var(--radius);
  font-weight: 650;
  color: #fff;
  background: var(--primary);
  transition: transform 0.1s, filter 0.15s;
}
.submit.expense { background: linear-gradient(135deg, #ef4444, #f97316); }
.submit.income { background: linear-gradient(135deg, #16a34a, #22c55e); }
.submit:hover { filter: brightness(1.06); }
.submit:active { transform: scale(0.98); }
</style>
