<script setup>
import { ref, useSlots, computed } from 'vue';

// on définit une prop spéciale pour le v-model
const props = defineProps({
  modelValue: {
    type: Number,
    default: 0
  }
});

const emit = defineEmits(['update:modelValue']);

const slots = useSlots();
const tabs = computed(() => slots.default?.() || []);
const hoveredTab = ref(null);

const selectedTab = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
});

const setSelectedTab = (index) => {
  selectedTab.value = index;
};
</script>

<template>
  <div
    class="glider-container"
    @mouseleave="hoveredTab = null"
  >
    <button
      v-for="(tab, index) in tabs"
      :key="index"
      @click="setSelectedTab(index)"
      @mouseenter="hoveredTab = index"
      :class="['glider-tab', { 'glider-tab--selected': selectedTab === index }]"
    >
      <slot name="tab-content" :tab="tab" :index="index">
        {{ tab.children }}
      </slot>
    </button>
    <div
      class="glider-indicator"
      :style="{
        left: `${(hoveredTab !== null ? hoveredTab : selectedTab) * (100 / tabs.length)}%`,
        width: `${100 / tabs.length}%`
      }"
    ></div>
  </div>
</template>

<style scoped>
.glider-container {
  width: 100%;
  display: flex;
  position: relative;
  background-color: var(--quaternary);
  border-radius: 20px;
  overflow: hidden;
}

.glider-tab {
  flex: 1;
  padding: 6px 0;
  position: relative;
  z-index: 99;
  background-color: transparent;
  border: 0;
  outline: none;
  color: var(--text);
  cursor: pointer;
  font-weight: 500;
  transition: color 0.2s ease-out;
}

.glider-tab--selected {
  color: #FFFFFF !important;
}

.glider-indicator {
  position: absolute;
  height: 100%;
  background: var(--main);
  z-index: 9;
  border-radius: 20px;
  transition: left 0.2s ease-out, width 0.2s ease-out;
}
</style>
