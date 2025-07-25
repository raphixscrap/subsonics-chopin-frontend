<template>
    <img v-if="src" :src="src" />
    <img v-else :src="`https://cdn.discordapp.com/embed/avatars/${serverId % 5}.png`" />
</template>
<script setup>
    const props = defineProps({
        src: {
            type: String,
            default: null
        },
        serverId: {
            type: String,
            default: null
        }
    }); 
</script>
<style scoped>
    img {
        width: 70px;
        height: 70px;
        border-radius: 15px;
        background-color: var(--main);
    }   
</style>