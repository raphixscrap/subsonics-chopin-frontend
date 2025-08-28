<template>
    <div class="icon-action">
        <span class="icon"><slot></slot></span>
        <span v-if="active" class="active-indicator"></span>
    </div>
</template>
<script setup>
const props = defineProps({
    active: {
        type: Boolean,
        default: false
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

.icon-action {
    position: relative;
}

.active-indicator {
    position: absolute;
    border-radius: 100%;
    width: 4px;
    height: 4px;
    bottom: -15%;
    left: 50%;
    transform: translate(-50%, 0);
    background: var(--text);
}

.icon:hover {
   cursor: pointer;
   filter: brightness(0.8);
} 

.icon:active {
   cursor: pointer;
   filter: brightness(0.7);
} 
</style>