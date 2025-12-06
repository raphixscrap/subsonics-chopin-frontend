<template>
    <section class="list-container">
            <div v-if="previousList && previousList.length > 0" v-for="(video, index) in previousList" :key="id" class="list-video">
                <VideoQueue little :video="video" :index="index"></VideoQueue>
                <IconAction @click="setSelectedIndex(index)" icon="fa-ellipsis-vertical"></IconAction>
            </div>
            <div class="allSpace" v-else>
                <p class="text-secondary"><Icon font-size="2em" icon="fa-solid fa-circle-xmark"/> Aucun élément dans l'historique</p>
            </div>

            <ContextMenu ref="contextMenu">
                 <div v-if="globalStore.currentChannel" @click="playNow(false)">
                    <AddList/>
                    <p>Ajouter à la liste de lecture</p>
                </div>
                <div  v-if="globalStore.currentChannel" @click="playNow(true)">
                    <Icon icon="fa-solid fa-play"/>
                    <p>Jouer maintenant</p>
                </div>
                <div v-if="!isAFile" @click="savePlaylist()">
                    <Icon icon="fa-solid fa-floppy-disk"/>
                    <p>Sauvegarder dans une playlist</p>
                </div>
    
            </ContextMenu>

            <Modal ref="saveModal" icon="fa-save" title="Sauvegarder dans une playlist">
            <Video v-if="selectedIndex" class="save-video" :video="previousList[selectedIndex]"/>
            <Selector ref="playlistSelector" v-if="userStore.playlists?.length > 0">
                <p class="selectorp" :value="playlist.playlistId" v-for="playlist in userStore.playlists" :key="playlist.playlistId"><Icon :icon="playlist.type === 'youtube' ? 'fa-brands fa-youtube' : 'fa-solid fa-music'" /> {{ playlist.title }}</p>
            </Selector>
            <p v-else class="info-no">Vous n'avez pas encore de playlist. Créez-en une pour sauvegarder ce titre.</p>
            <Button :disabled="userStore.playlists?.length === 0" @click="Events.emit('video:add', { video: previousList[selectedIndex], playlistId: playlistSelector.firstSlot().props.value }); saveModal.close()" icon="fa-solid fa-save">Sauvegarder</Button>
        </Modal>
    </section>
</template>
<script setup>
import VideoQueue from '@/components/UI/VideoQueue.vue';
import IconAction from '@/components/UI/IconAction.vue';
import { ref, computed, useId } from 'vue';
import ContextMenu from '@/components/UI/ContextMenu.vue';
import Button from '@/components/UI/Button.vue';
import { IORequest } from '@/utils/IORequest';
import Modal from '@/components/UI/Modal.vue';
import Selector from '@/components/UI/Selector.vue';
import Video from '@/components/UI/Video.vue';
import { useUserStore } from '@/stores/userStore';
import Events from '@/utils/Events';
import AddList from '@/assets/Icons/AddList.vue';
import { useGlobalStore } from '@/stores/globalStore';

const id = useId()
const userStore = useUserStore();
const globalStore = useGlobalStore();

const selectedIndex = ref(null)
const contextMenu = ref(null)
const saveModal = ref(null)
const playlistSelector = ref(null)

const isAFile = computed(() => {
    if(selectedIndex.value == null) return false;
    const video = props.previousList[selectedIndex.value];
    return video.type === "attachment";
})

function setSelectedIndex(index) {
    selectedIndex.value = index;
    contextMenu.value.show()
}

function playNow(now) {
    if(selectedIndex.value == null) return;
     IORequest("/QUEUE/PLAY", null, {index: selectedIndex.value, now: now, listType: "previous"} )
}

function savePlaylist() {
   if(selectedIndex.value == null) return;
   saveModal.value.open()
}


const props = defineProps({
    selectedTab: Number,
    online: {},
    previousList: Array
})
</script>
<style scoped>

.list-container {
    flex: 1;
    display: flex;
      position: absolute;
    flex-direction: column;
    gap: 5px;
    overflow-y: auto;
    padding-right: 5px;
    width: 100%;
    height: 100%;
}

.text-secondary {
    color: var(--text-secondary);
    display: flex;
    align-items: center;
    flex-direction: column;
    flex: 1;
    gap: 10px;
    justify-content: center;
    font-size: 1.3em;
    text-align: center;
}

.list-video {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
}

.allSpace {
    flex: 1;
    display: flex;
}
</style>