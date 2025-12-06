<template>
    <section class="list-global">
        <Button :disabled="!online || !nextList || nextList.length === 0" @click="clearList()" icon="fa-trash">Vider la liste</Button>
        <section class="list-container">
            <draggable v-model="localNextList" v-bind="dragOptions" @end="onDragEnd" item-key="id" :disabled="!online" :class="{ 'drag-disabled': !online }">
                <template #item="{ element: video, index }">
                    <div class="list-video">
                        <VideoQueue little :video="video"></VideoQueue>
                        <IconAction @click="setSelectedIndex(index, $event)" icon="fa-ellipsis-vertical"></IconAction>
                    </div>
                </template>
            </draggable>
            <div class="allSpace" v-if="online && (!nextList || nextList.length === 0)">
                <p class="text-secondary"><Icon font-size="2em" icon="fa-solid fa-circle-xmark"/> Aucun élément dans la liste de lecture</p>
            </div>
            <div class="allSpace" v-else-if="!online">
                <p class="text-secondary"><Icon font-size="2em" icon="fa-solid fa-link-slash"/> Subsonics est hors ligne</p>
            </div>
            <ContextMenu ref="contextMenu">
                <div @click="playNow()">
                    <Icon icon="fa-solid fa-play"/>
                    <p>Jouer maintenant</p>
                </div>
                <div @click="moveUp()">
                    <Icon icon="fa-solid fa-list-ol"/>
                    <p>Déplacer en première position</p>
                </div>
                <div v-if="!isAFile" @click="savePlaylist()">
                    <Icon icon="fa-solid fa-floppy-disk"/>
                    <p>Sauvegarder dans une playlist</p>
                </div>
                <div @click="deleteItem()">
                    <Icon icon="fa-solid fa-trash"/>
                    <p>Supprimer</p>
                </div>
            </ContextMenu>
        </section>
        <Modal ref="saveModal" icon="fa-save" title="Sauvegarder dans une playlist">
            <Video v-if="selectedIndex" class="save-video" :video="nextList[selectedIndex]"/>
            <Selector ref="playlistSelector" v-if="userStore.playlists?.length > 0">
                <p class="selectorp" :value="playlist.playlistId" v-for="playlist in userStore.playlists" :key="playlist.playlistId"><Icon :icon="playlist.type === 'youtube' ? 'fa-brands fa-youtube' : 'fa-solid fa-music'" /> {{ playlist.title }}</p>
            </Selector>
            <p v-else class="info-no">Vous n'avez pas encore de playlist. Créez-en une pour sauvegarder ce titre.</p>
            <Button :disabled="userStore.playlists?.length === 0" @click="Events.emit('video:add', { video: nextList[selectedIndex], playlistId: playlistSelector.firstSlot().props.value }); saveModal.close()" icon="fa-solid fa-save">Sauvegarder</Button>
        </Modal>
    </section>
</template>

<script setup>
import VideoQueue from '@/components/UI/VideoQueue.vue';
import IconAction from '@/components/UI/IconAction.vue';
import { useId, ref, onMounted, watch, computed } from 'vue';
import ContextMenu from '@/components/UI/ContextMenu.vue';
import Button from '@/components/UI/Button.vue';
import { IORequest } from '@/utils/IORequest';
import Modal from '@/components/UI/Modal.vue';
import Selector from '@/components/UI/Selector.vue';
import Video from '@/components/UI/Video.vue';
import { useUserStore } from '@/stores/userStore';
import Events from '@/utils/Events';
import draggable from 'vuedraggable';

const id = useId()
const contextMenu = ref(null)
const selectedIndex = ref(null)
const saveModal = ref(null)
const userStore = useUserStore()
const playlistSelector = ref(null)
const localNextList = ref([])

const isAFile = computed(() => {
    if(selectedIndex.value == null) return false;
    const video = props.nextList[selectedIndex.value];
    return video.type === "attachment";
})

const dragOptions = {
    animation: 200,
    disabled: false,
    ghostClass: 'ghost',
    handle: '.list-video',
    forceFallback: false,
    fallbackClass: 'dragging',
    dragClass: 'dragging',

    fallbackOnBody: false,
    swapThreshold: 0.65,
};

const props = defineProps({
    selectedTab: Number,
    online: {},
    nextList: Array
})

watch(() => props.nextList, (newList) => {
    localNextList.value = newList
})

onMounted(() => {
    localNextList.value = props.nextList
})



const emit = defineEmits(['update:nextList']);

function clearList() {
    IORequest("/QUEUE/NEXT/DELETEALL")
}

function setSelectedIndex(index, event) {
    selectedIndex.value = index;
    // Check if the ctrl key is pressed without using event

   const isCtrlPressed = event.ctrlKey || event.metaKey; 
   if(isCtrlPressed) {
       deleteItem()
   } else {
       contextMenu.value.show()
   }
}

function deleteItem() {
    if(selectedIndex.value == null) return;
    IORequest("/QUEUE/NEXT/DELETE", null, selectedIndex.value)
}

function moveUp() {
    if(selectedIndex.value == null) return;
    IORequest("/QUEUE/NEXT/MOVE", null, {index: selectedIndex.value, newIndex: 0} )
}

function playNow() {
    if(selectedIndex.value == null) return;
     IORequest("/QUEUE/PLAY", null, {index: selectedIndex.value, now: true, listType: "next"} )
}

function savePlaylist() {
   if(selectedIndex.value == null) return;
   saveModal.value.open()
}

function onDragEnd(event) {
    if (!props.online) return;
    const oldIndex = event.oldIndex;
    const newIndex = event.newIndex;
    if (oldIndex !== newIndex) {
        IORequest("/QUEUE/NEXT/MOVE", null, { index: oldIndex, newIndex: newIndex });
    }
}
</script>

<style scoped>
.list-container {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: 100%;
    height: 100%;
    overflow-y: auto;
    user-select: none;
}

.dragging {
    opacity: 0;
    display: none;
}

.list-global {
    flex: 1;
    display: flex;
    position: absolute;
    flex-direction: column;
    gap: 10px;
    overflow: hidden;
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
    margin-top: 2.5px;
    margin-bottom: 2.5px;
    padding-right: 5px;
}
.allSpace {
    flex: 1;
    display: flex;
}



</style>
