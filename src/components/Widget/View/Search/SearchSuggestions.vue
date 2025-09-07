<template>
    <div ref="suggestions" class="search-suggestions">
        <ul>
            <li class="search-suggestion" v-for="result in results" :key="result.id" @click="selectResult(result[0])">
                {{ result[0] }}
                <Icon class="search-icon" icon="fa-solid fa-arrow-up-right-from-square" style="float: right;"/>
            </li>
        </ul>
    </div>
</template>

<script setup>
import { onMounted, ref, watch } from 'vue';
import Events from '@/utils/Events';

const props = defineProps({
    query: String
});

const results = ref([]);
const suggestions = ref(null);

onMounted(() => {
    window.addEventListener('click', (event) => {
        if (suggestions.value && !suggestions.value.contains(event.target)) {
            results.value = [];
        }
    });
    
    window.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            results.value = [];
        }

        if (event.key === 'Enter') {
            results.value = [];
        }
    });
})

watch(() => props.query, (newQuery) => {
    if (newQuery) {
        fetchSuggest(newQuery)
            .then(data => {
                results.value = data[1];
            });
    } else {
        results.value = [];
    }
});

function fetchSuggest(query) {
  return new Promise((resolve, reject) => {
    const callbackName = "jsonp_callback_" + Math.random().toString(36).substr(2, 5);

    window[callbackName] = function(data) {
      resolve(data);
      delete window[callbackName];
      script.remove();
    };

    const script = document.createElement("script");
    script.src = `https://suggestqueries.google.com/complete/search?client=youtube&ds=yt&q=${encodeURIComponent(query)}&callback=${callbackName}`;
    script.onerror = reject;
    document.body.appendChild(script);
  });
}

function selectResult(result) {
    Events.emit("SEARCH_RESULT_SELECTED", result);
    
}

Events.on("SEARCH_RESULT_SENDED", () => {
    results.value = [];
})

</script>

<style scoped>
.search-suggestions {
    position: absolute;
    background: var(--secondary);
    opacity: 0.95;
    z-index: 1000;
    width: 100%;
    top: 40px;
    max-height: 30vh;
    overflow-y: auto;
    border-radius: 10px;
}

.search-suggestions ul {
    list-style: none;
    padding: 0;
    margin: 0;
}

.search-suggestions li {
    padding: 10px;
    cursor: pointer;
}

.search-icon {
    display: none;
    opacity: 0.5;
}

.search-suggestion:hover .search-icon {
    display: block !important;
}

.search-suggestions li:hover {
    background: var(--tertiary);
}
</style>