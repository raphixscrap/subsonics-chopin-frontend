<template>
    <div class="playlist-view">
        <PlaylistHeader :is-playlist="true" :results="props.playlist"/>
        <p ref="successMessage" v-if="hasBeenActualized"> <Success>Cette playlist vient d'être mise à jour.</Success> </p>
        <div class="search-playlist-results-container">
        <div v-if="props.playlist?.songs?.length > 0" class="search-playlist-results">
            <VideoComposable delete v-for="result in props.playlist.songs" :key="result.id" :video="result"/>
        </div>
        <div v-else class="search-playlist-no-results">
            <p><Icon icon="fa-ban"/> Aucun titre</p>
            <p class="info-no">Vous n'avez pas encore ajouté de titre à cette playlist. <br/> Faites une recherche et sauvegarder les avec <Icon icon="fa-solid fa-save"/> </p>
        </div>
        </div>
    </div>
</template>
<script setup>
import { useUserStore } from '@/stores/userStore';
import PlaylistHeader from '../Search/PlaylistHeader.vue';
import VideoComposable from '@/components/Widget/VideoComposable.vue';
import Success from '@/components/UI/Success.vue';
import { onMounted, ref } from 'vue';

const userStore = useUserStore();
const successMessage = ref(null);

const props = defineProps({
    playlist: {
        type: Object,
        required: true
    },
    hasBeenActualized: {
        type: Boolean,
        default: false
    }
})

onMounted(() => {
    setTimeout(() => {
        if(successMessage.value)
            successMessage.value.style.display = "none";
    }, 5000);
})


</script>
<style scoped>
.playlist-view {
    display: flex;
    flex-direction: column;
    gap: 10px;
    flex: 1;
}

.info-no {
    font-size: 0.5em;
    color: var(--text-secondary);
}

.search-playlist-no-results {
     text-align: center;
     flex-direction: column;
    font-size: 1.7em;
    color: var(--text-secondary);
    opacity: 0.8;
    flex: 1;
    display: flex;
    gap: 5px;
    align-items: center;
    justify-content: center;
    position: absolute;
}

.search-playlist-results-container {
    display: flex;
    position: relative;
    overflow-y: auto;
    justify-content: center;
    flex: 1;
}

.search-playlist-no-results p {
    margin: 0;
}

.search-playlist-results {
    display: grid;
    grid-template-columns: repeat(auto-fill,minmax(200px,auto));
    gap: 10px;
    flex: 1;
    width: 100%;
    position: absolute;
}


</style>
