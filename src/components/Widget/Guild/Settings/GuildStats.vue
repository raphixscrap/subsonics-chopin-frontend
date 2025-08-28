<template>
    <div class="metrics" v-if="metrics && metrics.length > 0">
        <Metric v-for="metric in metrics" :key="metric.id" :metric="metric" :server="server"/>
    </div>
    <div v-else>
        <p class="second">Aucune statistique enregistrée !</p>
    </div>
</template>
<script setup>
import { IORequest } from '@/utils/IORequest';
import Events from '@/utils/Events';
import { ref } from 'vue';
import { useUserStore } from '@/stores/userStore';
import { getReadableDuration } from '@/utils/TimeConverter';
import Metric from '@/components/UI/Metric.vue';



const userStore = useUserStore();

const metrics = ref(null);

const props = defineProps({
    server: {
        type: Object,
        required: true
    }
});

Events.on("GUILD_JOINED", () => {
    if(!(userStore.userInfo.identity.isAdmin || userStore.userInfo.identity.isMod || userStore.userInfo.identity.id == props.server.owner)) return;
    IORequest("/MOD/STATS", (data) => {
        metrics.value = data;
    });
});

</script>

<style scoped>
.second {
    color: var(--text-secondary);
    font-size: 0.8em;
}

.metrics {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-top: 10px;
    overflow-y: auto;
    max-height: 30vh;
}

</style>