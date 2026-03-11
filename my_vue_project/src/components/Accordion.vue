<template>
  <h3>Questions</h3>
  <div class="accordion" :class="{ multiple }">
    <div
      v-for="(item, idx) in items"
      :key="idx"
      class="accordion-item"
    >
      <button
        class="accordion-header"
        :aria-expanded="isOpen(idx) ? 'true' : 'false'"
        :aria-controls="`accordion-panel-${idx}`"
        @click="toggle(idx)"
      >
        <span class="accordion-title">{{ item.title }}</span>
        <span class="accordion-icon" :class="{ open: isOpen(idx) }">▾</span>
      </button>
      <div
        :id="`accordion-panel-${idx}`"
        class="accordion-panel"
        v-show="isOpen(idx)"
      >
        <div class="accordion-content">
          <div class="accordion-content--main" v-if="item.text" v-html="item.text" />
          <div class="accordion-content--links" v-if="item.links" v-for="(link, i) in item.links" :key="link.i">
            <a :href="link.link.url" target="_blank" rel="noopener noreferrer">{{ link.link.title }}</a>
          </div>
        </div>
        
        
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, defineProps } from 'vue'

const props = defineProps({
  items: { type: Array, required: true },
  multiple: { type: Boolean, default: false },
  defaultOpenIndex: { type: Number, default: -1 },
})

const openStates = ref([])

watch(
  () => props.items,
  (list) => {
    // initialize open states
    const initial = list.map((_, i) => props.multiple ? false : i === props.defaultOpenIndex)
    openStates.value = initial
  },
  { immediate: true }
)

function isOpen(index) {
  return !!openStates.value[index]
}

function toggle(index) {
  if (props.multiple) {
    openStates.value[index] = !openStates.value[index]
    return
  }
  openStates.value = openStates.value.map((_, i) => i === index ? !openStates.value[i] : false)
}
</script>

<style scoped>
.accordion {
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid #e9ecef;
}
.accordion-item + .accordion-item { border-top: 1px solid #e9ecef; }

.accordion-header {
  width: 100%;
  text-align: left;
  background: #f8f9fa;
  color: #212529;
  padding: 14px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  border: 0;
}
.accordion-header:hover { background: #f1f3f5; }
.accordion-title { font-weight: 600; }
.accordion-icon { transition: transform 0.2s ease; }
.accordion-icon.open { transform: rotate(180deg); }

.accordion-panel { background: #fff; }
.accordion-content { padding: 16px; }

/* WP content inside accordion uses global .content styles */
.accordion-content :deep(.content img) { max-width: 100%; height: auto; }

.accordion-content--links { margin-top: 12px; }
.accordion-content--links a { display: block; margin-bottom: 4px; color: inherit; }
</style>