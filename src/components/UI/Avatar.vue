<template>
    <img :src="`https://cdn.discordapp.com/avatars/${userId}/${avatarUrl}`" alt='User Avatar'>
</template>
<script setup>
const props = defineProps({
    userId: {
        type: String,
        required: true
    },
    avatarUrl: {
        type: String,
        required: true
    }
}); 
</script>
<style scoped>
img {
    border-radius: 100%;
    width: 50px;
    height: 50px;
    object-fit: cover;
}
</style>