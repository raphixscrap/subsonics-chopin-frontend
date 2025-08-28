<template>
    <div class="search">
        <Icon color="#FFFFFF" icon="fa-solid fa-magnifying-glass" style="width: 20px;" />
        <input name="search" ref="searchBar" type="text" placeholder="Insérer votre recherche ici" v-model="searchQuery" />
        <div class="search-actions">
            <IconAction
                icon="fa-solid fa-cloud-arrow-up"
                color="#FFFFFF"
                title="Mes fichiers"
                @click="Events.emit('VIEW_FILES')"
            />
            <IconAction
                icon="fa-solid fa-clipboard-list"
                title="Lire les informations"
                class="docs-icon"
                color="#FFFFFF"
                @click="Events.emit('VIEW_INFO')"
            />
        </div>
    </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue';
import IconAction from '../UI/IconAction.vue';
import { IORequest } from '@/utils/IORequest';
import Events from '@/utils/Events';

const searchBar = ref(null);
const searchQuery = ref('');

onMounted(() => {
    searchBar.value.addEventListener('change', find);
});

//TODO: Faire un systême de suggestions.

function find() {
    // If on mobile close the keyboard
    if (window.innerWidth < 768) {
        searchBar.value.blur();
    }
    if (searchQuery.value.trim() === '') {
        return;
    }
    Events.emit("SEARCH_STARTED");
    IORequest("/SEARCH", (data) => {
        Events.emit("SEARCH_RESULT", {data: data, query: searchQuery.value});
    }, searchQuery.value);
}

Events.on("VIEW_CLOSED", () => {
    searchQuery.value = '';
});



</script>

<style scoped>
.search {
    display: flex;
    align-items: center;
    padding: 10px;
    gap: 5px;
    background-color: var(--main);
    border-radius: 10px;
    box-shadow: 2px 2px 10px 0px rgba(0, 0, 0, 0.50);
}

.search input {
    border: none;
    outline: none;
    background: var(--secondary);
    color: var(--text-primary);
    border-radius: 10px;;
    flex: 1;
    padding: 10px 10px;
    border-radius: 20px;
}

.search input::placeholder {
    color: var(--text-secondary);
}

.docs-icon {
    display: none;
}

.search-actions {
    display: flex;
    align-items: center;
    gap: 10px;
}

@media screen and (max-width: 768px),
       screen and (max-height: 607px) {
    .docs-icon {
        display: block;
    }
}
</style>