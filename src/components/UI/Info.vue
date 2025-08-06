<template>
    <div :class="{ second: secondary }">
     <Icon icon="fa-solid fa-circle-info"></Icon>
     <div class="info-message">
        <slot></slot>
     </div>
   
    </div>
  
</template>
<script setup>
defineProps({
    secondary: {
        type: Boolean,
        default: false
    }
})
</script>
<style scoped>

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

    div {
        display: flex;
        align-items: center;
        gap: 10px;
        animation: fadeIn 0.5s ease-in-out;
    }

    .info-message {
        display: flex;
        text-align: justify;
    }

    .second {
        color: var(--text-secondary) !important;
        font-size: 12px;
    }
</style>