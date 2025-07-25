<template>
    <img v-if="serverIcon" :src="`https://cdn.discordapp.com/icons/${serverId}/${serverIcon}.png?`" />
    <img v-else :src="`https://cdn.discordapp.com/embed/avatars/${serverId % 5}.png`" />
</template>
<script setup>
    const props = defineProps({
        serverId: {
            type: String,
            required: true
        },
        serverIcon: {
            type: String,
            default: ''
        }
    }); 
</script>
<style scoped>
    img {
        width: 70px;
        height: 70px;
        border-radius: 10px;
        background-color: var(--secondary);
    }   
</style>