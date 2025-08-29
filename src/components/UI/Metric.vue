<template>
<div class="metric">
            <div class="metric-header">
                <Icon class="metric-icon" :icon="getIcons(metric.name)" />
                <div class="metric-info">
                    <p class="metric-name">{{ metric.description.replace(server.id, "").replace(server.name, "").replace(":", "") }}</p>
                    <p class="metric-id">{{ metric.name }}</p>
                </div>
            </div>
        <p class="metric-value" v-if="metric.name.includes('Seconds')">{{ getReadableDuration(metric.value) }}</p>
    <p v-else class="metric-value">{{ metric.value }}</p>
</div>
</template>
<script setup>
import { ref } from 'vue';
import { getReadableDuration } from '@/utils/TimeConverter';

const props = defineProps({
    metric: {
        type: Object,
        required: true
    },
    server: {
        type: Object,
        required: true
    }
});

function getIcons(name) {
    if(name.includes("Commands")) return "fa-solid fa-terminal";
    if(name.includes("Music")) return "fa-solid fa-music";
    if(name.includes("Seconds")) return "fa-solid fa-clock";
    return "fa-solid fa-chart-bar";
}
</script>
<style scoped>  
.metric {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px;
    background-color: var(--tertiary);
    border-radius: 10px;
}

.metric-info {
    display: flex;
    flex-direction: column;
}

.metric-info p {
    margin: 0;
}

@media screen and (max-width: 768px),
       screen and (max-height: 607px)  {

    .metric {
        flex-direction: column;
    }

    .metric-value {
        width: 20%;   
        text-align: center;
        margin-top: 5px;
    }
    
    .metric-name {
        word-break: keep-all;
    }
}

.metric-name {
    font-weight: bold;
    color: var(--text-primary);
}

.metric-id {
    color: var(--text-secondary);
    font-size: 0.7em;
    word-break: break-all;;
}

.metric-header {
    display: flex;
    align-items: center;
    gap: 10px;
}

.metric-value {
    background-color: var(--secondary);
    padding: 5px;
    border-radius: 5px;
}

.metric-icon {
    background-color: var(--secondary);
    padding: 20px;
    border-radius: 100%;
    width: 16px;
    height: 16px;
}
</style>
