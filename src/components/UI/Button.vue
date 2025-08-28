<template>
    <button :disabled="props.disabled" :class="disableClass" @click="$emit('click')">
        <Icon v-if="props.icon" :icon="props.icon" />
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
    },
    colorLower: {
        type: Boolean,
        default: false
    },
    icon: {
        type: String,
        default: null
    }
});

const disableClass = computed(() => {
    return props.disabled ? props.colorLower ? 'disabled color-lower' : 'disabled' : '';
});

//TODO: Refactor every button component to use the icon prop

</script>
<style scoped>
button {
    background-color: var(--main);
    color: rgb(255, 255, 255);
    border: none;
    border-radius: 5px;
    padding: 7px;
    display: flex;
    gap: 5px;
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

.color-lower {
    background-color: var(--secondary) !important;
}

.color-lower:hover {
    background-color: var(--secondary) !important;
}

.color-lower:active {
    background-color: var(--secondary) !important;
}
</style>