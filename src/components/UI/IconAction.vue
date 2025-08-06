<template>
    <Icon :style="{'font-size': size ? size : ''}" :color="color" :class="!fixed ? 'icon' : 'fixed'" :icon="icon" />
</template>
<script setup>
const props = defineProps({
    icon: {
        type: String,
        required: true
    },
    color: {
        type: String,
        default: 'var(--text)'
    },
    fixed: {
        type: Boolean,
        default: false
    },
    size: {
        type: String,
        default: null
    }
});

</script>
<style scoped>
.icon {
    font-size: 1.3em;
    transition: filter 0.3s ease;
}

.fixed {
    font-size: 1.3em;
    transition: filter 0.3s ease;
}

.icon:hover {
   cursor: pointer;
   filter: brightness(0.8);
} 
</style>