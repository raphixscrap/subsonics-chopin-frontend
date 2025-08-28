<template>
    <div class="advice-item">
        <Icon class="advice-icon" :icon="`fa-solid ${props.icon}`"/>
        <p>{{ props.text }}</p>
    </div>
</template>
<script setup>

const props = defineProps({
    text: String,
    icon: String
});
</script>
<style scoped>
.advice-item {
    display: flex;
    align-items: center;
    background-color: var(--tertiary);
    border-radius: 10px;
    padding: 12px;
    font-size: 1.1em;
    gap: 10px;
}

.advice-icon {
    background-color: var(--quaternary);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
    border-radius: 100%;
    font-size: 1.5em;
    width: 30px;
    height: 30px;
}

@media screen and (max-width: 768px),
       screen and (max-height: 607px) {
    .advice-item {
        font-size: 0.8em;
    }

    .advice-icon {
        width: 20px;
        height: 20px;
        padding: 20px;
        font-size: 1.2em;
    }
    
}

</style>