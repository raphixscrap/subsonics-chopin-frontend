<template>
  <Box padding="closed" class="view">
    <IconAction
      :class="actualComponent.onlyMobile ? 'hideOnMobile' : ''"
      @click="returnDefault()"
      v-if="!actualComponent.unclosable"
      icon="fa-solid fa-xmark"
      class="close"
    />

    <!-- Écran de chargement -->
    <LoadingView v-if="isLoading" :message="loadingMessage" />

    <!-- Composant réel (pré-chargé mais masqué tant que loading) -->
    <component
      v-show="!isLoading"
      :is="actualComponent.component"
      v-bind="actualComponent.props"
    />
  </Box>
</template>

<script setup>
import Box from '../UI/Box.vue';
import Events from '@/utils/Events';
import { shallowRef, ref, watch, onMounted } from 'vue';

import LoadingView from '@/components/Widget/View/LoadingView.vue';
import SearchResults from '@/components/Widget/View/SearchResults.vue';
import Default from '../Widget/View/Default.vue';
import IconAction from '../UI/IconAction.vue';
import { useGlobalStore } from '@/stores/globalStore';
import UploadFiles from '../Widget/View/UploadFiles.vue';
import PlaylistView from '../Widget/View/Playlist/PlaylistView.vue';
import Advice from '../Widget/View/Home/Advice.vue';
import History from '../Widget/View/Home/History.vue';

const defaultComponent = {
  component: Default,
  unclosable: true,
  default: true,
  props: {},
};

const globalStore = useGlobalStore();
const actualComponent = shallowRef(defaultComponent);

// Nouveaux états
const isLoading = ref(false);
const loadingMessage = ref("");

onMounted(() => {
  globalStore.isViewShowing = false;
});

watch(() => actualComponent.value, (value) => {
  Events.emit('view:change', value.component);
  globalStore.isViewShowing = !(value && value.default);
});

function returnDefault() {
  Events.emit("VIEW_CLOSED");
  actualComponent.value = defaultComponent;
}

function setLoading(message) {
  loadingMessage.value = message;
  isLoading.value = true;
}

function finishLoading() {
  isLoading.value = false;
}

// === EVENTS ===
Events.on("SEARCH_STARTED", () => {
  setLoading("Recherche en cours");
});

Events.on("SEARCH_RESULT", async (data) => {
  setLoading("Chargement des résultats de recherche...");

  const isPlaylist = data?.data?.form === "PLAYLIST";
  const isOneSong = data?.data?.form === "SONG";
  if (isOneSong) data.data = [data.data];

  actualComponent.value = {
    component: SearchResults,
    props: {
      results: data.data,
      playlist: isPlaylist,
      query: data.query,
    },
  };

  finishLoading(); // on enlève le loader seulement une fois que le composant est prêt
});

Events.on("VIEW_INFO", () => {
  setLoading("Chargement des informations...");

  if (actualComponent.value.onlyMobile) {
    returnDefault();
    finishLoading();
    return;
  }

  actualComponent.value = {
    component: Default,
    onlyMobile: true,
    props: {}
  };

  finishLoading();
});

Events.on("VIEW_FILES", () => {
  setLoading("Chargement des fichiers...");

  actualComponent.value = {
    component: UploadFiles,
    props: {}
  };

  finishLoading();
});

Events.on("VIEW_PLAYLIST", (data) => {
  setLoading("Chargement de la playlist...");

  actualComponent.value = {
    component: PlaylistView,
    props: {
      playlist: data.playlist,
      hasBeenActualized: data.hasBeenActualized,
    },
  };

  finishLoading();
});

Events.on("VIEW_RESET", () => {
  returnDefault();
  finishLoading();
});

Events.on("VIEW_HELP", () => {
  setLoading("Chargement de l'aide...");

  actualComponent.value = {
    component: Advice,
    props: {}
  };

  finishLoading();
});

Events.on("VIEW_HISTORY", () => {
  setLoading("Chargement de l'historique...");

  actualComponent.value = {
    component: History,
    props: {}
  };

  finishLoading();
});
</script>
<style scoped>

.close {
    position: absolute;
    top: 10px;
    right: 10px;
    color: var(--primary-inverse);
    cursor: pointer;
    z-index: 500;
}

.view {
    position: relative;
}

.hideOnMobile {
    display: none;
}   

@media screen and (max-width: 768px),
       screen and (max-height: 607px) {
    .hideOnMobile {
        display: block !important;
    }
}

</style>