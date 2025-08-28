<template>
    <section>
        <User mobile :user="userStore.userInfo" />
            <div class="user-action">
                <Button title="Paramètres" icon="fa-solid fa-gear" @click="userSettings.open()">Paramètres</Button>
                <Button title="Déconnexion" color="red" icon="fa-solid fa-right-from-bracket" @click="signOut(router)">Déconnexion</Button>
            </div>
        <UserSettings ref="userSettings"/>
    </section>
</template>
<script setup>
import IconAction from '@/components/UI/IconAction.vue';
import User from '@/components/UI/User.vue';
import { signOut } from '@/utils/UserRequest';
import { useRouter } from 'vue-router';
import { socket } from '@/socket.js';
import Button from '@/components/UI/Button.vue';

if(!socket.connected) {
    socket.connect();
}

import { useUserStore } from '@/stores/userStore';
import UserSettings from '@/components/Widget/User/UserSettings.vue';
import { ref, onMounted } from 'vue';
const userStore = useUserStore();
const router = useRouter();

const userSettings = ref(null);

</script>
<style scoped>
.user-action {
    display: flex;
    align-items: center;
    gap: 15px;
}

section {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    width: 100%;
    gap: 10px;
}


</style>