<template>
    <div class="loading">
        <div class="loading-content">
        <Icon icon="fa-solid fa-spinner" spin-pulse />
        <span class="message">{{ message }}</span>
        </div>
        <span class="second">Un peu de patience, le groupe se prépare !</span>
    </div>
</template>
<script setup>
const props = defineProps({
    message: {
        type: String,
        default: 'Chargement en cours'
    }
});
</script>
<style scoped>
.loading {
    display: flex;
    align-items: center;
    flex-direction: column;
    justify-content: center;
    height: 100%;
    font-size: 2rem;
    flex: 1;
    gap: 10px;
    color: var(--text-tertiary);
}

.loading-content {
    display: flex;
    align-items: center;
    gap: 10px;
}

.second {
    font-size: 0.8rem;
    color: var(--text-secondary);
    opacity: 0.8;
}

.message {
    font-size: 2rem;
}

@media screen and (max-width: 768px), 
       screen and (max-height: 607px) {
    .message {
        font-size: 0.8em;
    }
}
</style>