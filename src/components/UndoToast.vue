<script setup lang="ts">
defineProps<{ message: string | null }>()
const emit = defineEmits<{ undo: []; close: [] }>()
</script>

<template>
  <div class="toast-region" aria-live="polite">
    <Transition name="toast">
      <div v-if="message" class="toast" role="status">
        <span>{{ message }}</span>
        <button type="button" class="undo" @click="emit('undo')">Geri al</button>
        <button type="button" class="close" aria-label="Bildirimi kapat" @click="emit('close')">
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" /></svg>
        </button>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.toast-region {
  position: fixed;
  left: 0;
  right: 0;
  bottom: calc(16px + env(safe-area-inset-bottom));
  display: flex;
  justify-content: center;
  padding: 0 16px;
  pointer-events: none;
  z-index: 50;
}
.toast {
  display: flex;
  align-items: center;
  gap: 8px;
  max-width: 420px;
  width: 100%;
  padding: 8px 8px 8px 16px;
  border-radius: var(--radius);
  background: #1f2433;
  color: #f1f3f8;
  box-shadow: 0 10px 30px rgb(0 0 0 / 0.35);
  pointer-events: auto;
}
.toast span {
  flex: 1;
  font-size: 0.9rem;
}
.undo {
  min-height: 36px;
  padding: 0 12px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: #a5b4fc;
  font-weight: 700;
}
.undo:hover {
  background: rgb(165 180 252 / 0.12);
}
.close {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: #9aa3b5;
}
.close:hover {
  background: rgb(255 255 255 / 0.08);
}
.toast-enter-active,
.toast-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(12px);
}
</style>
