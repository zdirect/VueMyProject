<template>
  <transition name="fade">
    <div v-if="active" class="global-loader" aria-live="polite" aria-busy="true">
      <div class="spinner" />
      <div class="text">Loading...</div>
    </div>
  </transition>
</template>

<script>
export default {
  name: 'GlobalLoader',
  props: {
    active: {
      type: Boolean,
      default: false,
    },
  },
};
</script>

<style scoped>
.global-loader {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  background: rgba(255, 255, 255, 0.35);
  backdrop-filter: blur(6px);
  z-index: 9999;
}
.spinner {
  width: 28px;
  height: 28px;
  border: 3px solid rgba(0,0,0,0.1);
  border-top-color: #667eea;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
.text {
  font-weight: 600;
  color: #495057;
}
@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>