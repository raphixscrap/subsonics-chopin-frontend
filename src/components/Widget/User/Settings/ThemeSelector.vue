<template>
     <div class="theme-selector">
                <div @click="lightTheme.click()" class="theme-option">
                    <div>
                    <input ref="lightTheme" type="radio" name="theme" value="light" v-model="selectedTheme" />
                    <p>Clair</p>
                    </div>
                </div>
                <div @click="darkTheme.click()" class="theme-option">
                    <div>
                    <input ref="darkTheme" type="radio" name="theme" value="dark" v-model="selectedTheme" />
                    <p>Sombre</p>
                    </div>
                </div>
                <div @click="systemThemeInput.click()" class="theme-option">
                    <div>
                    <input ref="systemThemeInput" type="radio" name="theme" value="system" v-model="selectedTheme" />
                    <p>Système ({{ systemTheme }})</p>
                    </div>
                </div>
    </div>
</template>
<script setup>
import { useGlobalStore } from '@/stores/globalStore';
import { ref, watch } from 'vue';
const globalStore = useGlobalStore();

const selectedTheme = ref(localStorage.getItem('theme') || 'dark');
const systemTheme = ref(window.matchMedia('(prefers-color-scheme: dark)').matches ? 'Sombre' : 'Clair');

const lightTheme = ref(null);
const darkTheme = ref(null);
const systemThemeInput = ref(null);

watch(() => selectedTheme.value, (newTheme) => {
    globalStore.setTheme(newTheme);
});

</script>


<style scoped>
.theme-selector {
    display: flex;
    justify-content: space-between;
    width: 100%;
    gap: 10px;
}   
.theme-selector div {
    display: flex;
    align-items: center;
    gap: 5px;
}

.theme-selector span {
    font-size: 1em;
    color: var(--text-primary);
}
.theme-selector input[type="radio"]:checked + span {
    opacity: 0.9;
}
.theme-option {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 10px;;
    gap: 20px !important; 
    transition: all 0.2s ease-in-out;
    border-radius: 10px;
  
}

.theme-option:hover {
    transition: backgroundColor 0s ease-in-out;
    background-color: var(--primary);
    cursor: pointer;
}

.theme-selector p {
    margin: 0;
    font-size: 0.9em;
    color: var(--text-secondary);
    text-align: center;
    vertical-align: middle;
}

.theme-samples {
    display: flex;
    justify-content: space-around;
    width: 100%;
    gap: 10px;
    margin-top: 20px;
}

input[type="radio"] {
    margin: 0 !important;
    margin-right: 5px;
}

</style>