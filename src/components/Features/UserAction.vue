<template>
    <Box box-class="box" padding="closed">
            <User :user="userStore.userInfo" />
            <div class="user-action">
                <IconAction icon="fa-solid fa-gear" @click="goToSettings()"/>
                <IconAction color="red" icon="fa-solid fa-right-from-bracket" @click="signOut(router)"/>
            </div>
   
    </Box>
</template>
<script setup>
import Box from '../UI/Box.vue';
import IconAction from '../UI/IconAction.vue';
import User from '../UI/User.vue';
import { signOut } from '@/utils/UserRequest';
import { useRouter } from 'vue-router';
import { socket } from '@/socket.js';

if(!socket.connected) {
    socket.connect();
}

import { useUserStore } from '@/stores/userStore';
const userStore = useUserStore();


const router = useRouter();

function goToSettings() {
    console.log(router)
    router.push("/settings");
}

</script>
<style scoped>
.box {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-direction: row;
    gap: 30px;
    width: 100%;
}
.user-action {
    display: flex;
    align-items: center;
    gap: 15px;
}

</style>