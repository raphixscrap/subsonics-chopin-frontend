<template>
    <div class="history-container">
    <h2>🔄️ Historique personnel</h2>
    <p class="info">Voici les derniers titres que tu as écoutés (tout serveur confondu) !</p>
    <div v-if="history && history.length" class="history-list">
        <VideoComposable v-for="video in history" :key="id" :video="video" />
    </div>
    <p v-else-if="loading" class="none"><Icon icon="fa-spinner" spin-pulse /> Chargement en cours</p>
    <p v-else class="none">
        <span><Icon icon="fa-volume-xmark" /> Aucune chanson écoutée récemment.</span>
        <span class="sub-info">Dès que tu écoutes une chanson, elle apparaîtra ici.</span>
    </p>
    </div>
</template>
<script setup>
import { onMounted, ref } from 'vue';
import { IORequest } from '@/utils/IORequest';
import VideoComposable from '@/components/Widget/VideoComposable.vue';
import Events from '@/utils/Events';
import { useId } from 'vue'

const id = useId()

const history = ref([]);
const loading = ref(true);

onMounted(() => {
    IORequest('/USER/HISTORY', data => {
        history.value = data.reverse();
        loading.value = false;
    });
})

Events.on("player:update", () => {
    loading.value = true;
    IORequest('/USER/HISTORY', data => {
        history.value = data.reverse();
        loading.value = false;
    });
    //FIXME: Error on the history
    //FIXME: Remove the possibility to add file to playlist
})

</script>
<style scoped>
    .history-container {
        display: flex;
        flex-direction: column;
        flex: 1;
        gap: 8px;
    }

    h2 {    
        font-size: 1.7em;
        margin: 0;
    }

    .none {
        width: 100%;
        display: flex;
        align-items: center;
        flex-direction: column;
        justify-content: center;
        color: var(--text-secondary);
        font-size: 1.5em;
        gap: 10px;
        flex: 1;
    }

    .none span {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
    }

    .sub-info {
        font-size: 0.7em;
        margin: 0;
        color: var(--text-secondary);
   
    }

    .info {
        font-size: 0.9em;
        color: var(--text-secondary);
    }
    
    .history-list {
        flex: 1;
        overflow-y: auto;
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
        gap: 10px;
    }

</style>