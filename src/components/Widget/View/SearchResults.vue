<template>
    <div class="search-playlist" v-if="props.playlist">
        <PlaylistHeader :results="props.results" />
        <div class="search-playlist-results">
            <div class="search-results-container">
            <VideoComposable v-for="result in props.results.songs" :key="result.id" :video="result"/>
            </div>
        </div>
    </div>
    <div v-else-if="props.results?.length > 0" class="search-results">
        <div class="search-results-container">
            <VideoComposable v-for="result in props.results" :key="result.id" :video="result"/>
        </div>
    </div>
    <div v-else class="search-error">
        <Icon icon="fa-circle-question" />
        <p>Aucun résultat trouvé pour <strong style="word-wrap: break-word;">"{{ query }}"</strong></p>
    </div>
</template>
<script setup>
import { ref } from 'vue';
import VideoComposable from '@/components/Widget/VideoComposable.vue';
import PlaylistHeader from '@/components/Widget/View/Search/PlaylistHeader.vue';

const props = defineProps({
    results: {
        required: true
    },
    query: {
        type: String,
        required: true
    },
    playlist: {
        type: Boolean,
        default: false
    }
    
});

</script>
<style lang="css" scoped>
.search-results {
    flex: 1;
    display: flex;
    overflow-y: auto;
    position: relative;
}

.search-results-container {
    display: grid;
    grid-template-columns: repeat(auto-fill,minmax(200px,auto));
    gap: 10px;
    position: absolute;
    width: 100%;
}

.search-playlist {
    display: flex;
    flex-direction: column;
    gap: 10px;
    flex: 1;
}


.search-playlist-results {
    display: grid;
    grid-template-columns: repeat(auto-fill,minmax(200px,auto));
    gap: 10px;
    flex: 1;
    overflow-y: auto;
    position: relative;

}




.search-error {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    font-size: 1.5em;
    color: var(--text-secondary);
    
}

.search-error p {
    margin: 0;
    max-width: 50%;
}
</style>