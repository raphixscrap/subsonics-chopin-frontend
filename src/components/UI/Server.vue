<template>
    <div class="container-avatar">
        <ServerAvatar :server-id="server.id" :src="server.icon"/>
        <div class="info">
            <p class="name">{{ server.name }}</p>
            <p class="data"><Icon style="font-size: 10px;" :color="server.connected ? '#0BFF89' : '#FF0A0A'" icon="fa-solid fa-circle"/> {{ server.connected ? 'En ligne' : 'Hors ligne' }} - {{ server.serverMember }} membres</p>
         </div>
    </div>
</template>
<script setup>
import ServerAvatar from '../UI/ServerAvatar.vue';

const props = defineProps({
    server: {
        type: Object,
        default: () => ({
            id: '',
            name: 'Aucun serveur séléctionné',
            owner: false,
            icon: '',
            members: [],
            serverMember: 0,
            connected: false
        })
    }
});

</script>
<style scoped>
.container-avatar {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
}

p {
    margin: 0;
}

.data {
    color: var(--text-secondary);
    font-size: 0.8em;
    display: flex;
    align-items: center;
    gap: 3px;
}

.info {
    display: flex;
    flex-direction: column;
    gap: 5px;
}
</style>