<template>
    <button :disabled="props.disabled" :class="disableClass" @click="$emit('click')">
        <slot></slot>
    </button>
</template>
<script setup>
import { computed } from 'vue';
const events = defineEmits(['click']);
const props = defineProps({
    disabled: {
        type: Boolean,
        default: false
    }
});

const disableClass = computed(() => {
    return props.disabled ? 'disabled' : '';
});

</script>
<style scoped>
button {
    background-color: var(--main);
    color: rgb(255, 255, 255);
    border: none;
    border-radius: 5px;
    padding: 10px;
    display: flex;
    gap: 10px;
    justify-content: center;
    align-items: center;
    text-decoration: none;
    transition: all 0.3s ease;
}

button:hover {
    background-color: var(--main-hover);
    cursor: pointer;
}

button:active {
    background-color: var(--main-active);
    transform: scale(0.98);
}

.disabled {
    background-color: var(--tertiary);
    color: var(--text-secondary);
    cursor: not-allowed;
}

.disabled:hover {
    background-color: var(--tertiary) !important;
    cursor: not-allowed;
}

.disabled:active {
    background-color: var(--tertiary) !important;
    transform: none !important  ;
}
</style>