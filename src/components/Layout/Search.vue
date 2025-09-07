<template>
    <div class="search">
        <Icon color="#FFFFFF" icon="fa-solid fa-magnifying-glass" style="width: 20px;" />
        <div class="search-bar">
        <input autocomplete="off" name="search" ref="searchBar" type="text" placeholder="Insérer votre recherche ici" v-model="searchQuery" />
        <Icon color="#FFFFFF" v-if="searchQuery.trim() !== ''" icon="fa-solid fa-xmark" class="clear-icon" @click="searchQuery = ''" />
        <SearchSuggestions v-if="searchQuery.trim() !== '' && suggestClose" :query="searchQuery" />
        </div>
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
import SearchSuggestions from '@/components/Widget/View/Search/SearchSuggestions.vue';

const searchBar = ref(null);
const searchQuery = ref('');
const suggestClose = ref(true);

onMounted(() => {
    searchBar.value.addEventListener('change', () => {
        find();
        suggestClose.value = true;
    });

    searchBar.value.addEventListener('keydown', (event) => {
        suggestClose.value = true;   
    });
});

function find(queryByResult) {
    // If on mobile close the keyboard
    if (window.innerWidth < 768) {
        searchBar.value.blur();
    }
    if (searchQuery.value.trim() === '') {
        return;
    }
    if(queryByResult == "result") {
        Events.emit("SEARCH_RESULT_SENDED");
    }
    Events.emit("SEARCH_STARTED");
    IORequest("/SEARCH", (data) => {
        Events.emit("SEARCH_RESULT", {data: data, query: searchQuery.value});
        if(queryByResult == "result") {
        Events.emit("SEARCH_RESULT_SENDED");
        }
    }, searchQuery.value);
}

Events.on("VIEW_CLOSED", () => {
    searchQuery.value = '';
});

Events.on("SEARCH_RESULT_SELECTED", (result) => {
    searchQuery.value = result;
    suggestClose.value = false;
    Events.emit("SEARCH_RESULT_SENDED");
    find("result");
  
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

.clear-icon {
    cursor: pointer;
    position: absolute;
    right: 10px;
}

.search-bar {
    position: relative;
    flex: 1;
    display: flex;
    align-items: center;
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