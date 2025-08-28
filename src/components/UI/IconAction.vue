<template>
    <div class="icon-action">
        <Icon :style="{'font-size': size ? size : ''}" :color="color" :class="!fixed ? 'icon' : 'fixed'" :icon="icon" />
        <span v-if="active" :style="{'background': color}" class="active-indicator"></span>
    </div>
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
    },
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
    bottom: -30%;
    left: 50%;
    transform: translate(-50%, 0);
}

.icon:hover {
   cursor: pointer;
   filter: brightness(0.8);
} 
</style>