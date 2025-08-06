<template>
    <div class="search">
        <input type="text" placeholder="Search..." v-model="searchQuery" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const searchQuery = ref('');
</script>

<style scoped>
.search {
    display: flex;
    align-items: center;
    padding: 10px;
    background-color: var(--tertiary);
    border-radius: 10px;
}

.search input {
    border: none;
    outline: none;
    background: transparent;
    color: var(--text-primary);
    flex: 1;
    padding: 5px 10px;
    border-radius: 5px;
}

.search input::placeholder {
    color: var(--text-secondary);
}
</style>