<template>
    <DefaultSplash width="600px">
        <div class="error-page">
            <h1>Erreur ! </h1>
            <strong><p>On s'est trompé de mesure !</p></strong>
            <Box no-shadow  level="second" padding="closed">
                <p>Raison : {{ message }}</p>
            </Box>
            
        </div>
        <br>
        <router-link class="no-decoration" to="/">
            <Button><Icon icon="fa-solid fa-house"/> Revenir au concert</Button>
        </router-link>
    </DefaultSplash>

</template>
<script setup>
import DefaultSplash from '@/components/Layout/DefaultSplash.vue';
import Button from '@/components/UI/Button.vue'
import Box from '@/components/UI/Box.vue';
import { socket } from '@/socket';

defineProps({
    message: {
        type: String,
        default: "Une erreur est survenue"
    }
})

if(socket.connected) {
    socket.disconnect();
}   


</script>
<style scoped>

.error-page {
    max-width: 600px;
    width: 100%;
    text-align: center;;
}

</style>