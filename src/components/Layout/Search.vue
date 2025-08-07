<template>
    <div class="search">
        <Icon color="#FFFFFF" icon="fa-solid fa-magnifying-glass" style="width: 20px;" />
        <input ref="searchBar" type="text" placeholder="Insérer votre recherche ici" v-model="searchQuery" />
        <IconAction
            icon="fa-solid fa-cloud-arrow-up"
            color="#FFFFFF"
            title="Mes fichiers"
        />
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

function find() {
    if (searchQuery.value.trim() === '') {
        return;
    }
    Events.emit("SEARCH_STARTED");
    IORequest("/SEARCH", (data) => {
        Events.emit("SEARCH_RESULT", data);
    }, searchQuery.value);
}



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
</style>