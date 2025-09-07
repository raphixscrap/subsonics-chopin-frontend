<template>
    <div class="playlist">
        <!-- <p class="title"><Icon icon="fa-list-ol"/> Playlists</p> -->
        <div class="playlist-items">
            <div v-if="playlists.length > 0" class="playlist-items-list">
               <PlaylistItem :selected="globalStore.actualPlaylistId === value.playlistId" @click="Events.emit('playlist:open', value)" v-for="value in playlists" :key="value.playlistId" :title="value.title" :type="value.type"/>
            </div>
            <div class="none" v-else>
                <p class="none-title"><Icon icon="fa-circle-xmark"/>Aucune Playlist</p>
                <p class="none-info">
                    Vous n'avez pas encore créé de Playlist. <br/> Cliquez sur le bouton ci-dessous pour en ajouter une.
                </p>
            </div>
        </div>
        <Button icon="fa-add" class="add-playlist" @click="openModal()">Ajouter une playlist</Button>
    </div>
    <Modal icon="fa-list" title="Ajouter une Playlist" ref="modal">
        <div class="p-modal-content">
            <input type="text" v-if="!isYoutube" v-model="newPlaylistTitle" placeholder="Titre de la playlist" />
            <input type="text" v-if="isYoutube" v-model="urlLink" placeholder="Lien de la playlist Youtube" />
            <div @click="isYoutube = !isYoutube" class="youtube-import">
                <input type="checkbox" v-model="isYoutube" />
                <label>Importer depuis Youtube</label>
            </div>
            
            <Button icon="fa-add" :disabled="(!isYoutube && newPlaylistTitle.trim() === '') || (isYoutube && urlLink?.trim() === '')" @click="addPlaylist">Ajouter</Button>
            <p class="text-loading" v-if="isLoading"><Icon icon="fa-spinner" spin-pulse /> Création en cours...</p>
            <p class="text-loading" v-if="error"><Error> {{ error }}</Error></p>
        </div>
    </Modal>
</template>
<script setup>
import { IORequest } from '@/utils/IORequest';
import Button from '../UI/Button.vue';
import PlaylistItem from '../UI/PlaylistItem.vue';
import { onMounted, ref, onUnmounted } from 'vue';
import Modal from '../UI/Modal.vue';
import Error from '../UI/Error.vue';
import Events from '@/utils/Events';
import { useGlobalStore } from '@/stores/globalStore';
import { useUserStore } from '@/stores/userStore';
import PlaylistView from '@/components/Widget/View/Playlist/PlaylistView.vue';

const modal = ref(null);
const playlists = ref([]);
const newPlaylistTitle = ref('');
const isYoutube = ref(false);
const urlLink = ref(null);
const isLoading = ref(false);
const error = ref(null);

const globalStore = useGlobalStore();
const userStore = useUserStore();

//FIXME: Fix Ralentissement lors de grosses Playlists
//TODO: Faire la synchro google 
//TODO: Faire la possibilité d'envoyer une playlist


function openModal() {
    modal.value.open();
    newPlaylistTitle.value = '';
    isYoutube.value = false;
    urlLink.value = null;
    isLoading.value = false;
    error.value = null;
}

Events.on("playlist:init", (data) => {
    playlists.value = data; 
})

onMounted(() => {
    Events.emit("logic:init");
});

function addPlaylist() {
    if ((!isYoutube && newPlaylistTitle.value?.trim() === '') || (isYoutube && urlLink.value?.trim() === '')) {
        return;
    }
    if(isYoutube.value) newPlaylistTitle.value = urlLink.value;
    isLoading.value = true;
    IORequest("/PLAYLISTS/CREATE", (response) => {
        isLoading.value = false;
        if (response) {
            Events.emit("logic:init");
            modal.value.close();
        } else {
            error.value = "La playlist n'a pas pu être créée. Vérifier l'URL renseignée.";
        }
          newPlaylistTitle.value = '';
          isYoutube.value = false;
          urlLink.value = null;
        
    }, { name: newPlaylistTitle.value, url: urlLink.value });
}



</script>
<style scoped>

label {
    color: var(--text-secondary);
}

.text-loading {
    color: var(--text-secondary);
    display: flex;
    align-items: center;
    font-size: 0.9em;
    gap: 5px;
    cursor: pointer;
    text-align: center;
    justify-content: center;
}


.p-modal-content {
    display: flex;
    flex-direction: column;
    gap: 10px;
}


.playlist {
    flex: 1;
    display: flex;
    gap: 10px;
    flex-direction: column;
}

.playlist-items {
    flex: 1;
    overflow-y: auto;
    display: flex;
    position: relative;
}

@media screen and (max-width: 768px),
       screen and (max-height: 607) {
    .playlist-items {
        flex-direction: column;
    }
}

.playlist-items-list {
    position: absolute;
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.add-playlist {
    width: 100%;
}


p {
    margin: 2px 0px;
}


.title {
    font-size: 18px;
    margin: 0;
}

.none {
    text-align: center;
    color: var(--text-secondary);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 5px;
    font-size: 1.5em;
    justify-content: center;
    flex: 1;
}

.none-title {
    gap: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.none-info {
    text-align: center;
    color: var(--text-secondary);
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 0.6em;
    justify-content: center;
}
</style>    