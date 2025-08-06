<template>
    <div class="container" v-for="(member, index) in server.members" :key="index">
        <User :user="{identity: member}" /> 
        <IconAction :title="`Action sur ${member.username}`" @click="setTargetUser(member)" v-if="(userStore.userInfo.labels.includes('ADMIN') || (userStore.userInfo.labels.includes('MOD_' + server.id) && !member.isMod) || server.owner == userStore.userInfo.identity.id) && (member.id != server.owner && !member.isAdmin) "
            icon="fa-solid fa-ellipsis-vertical"
        />
        
    </div>
    <ContextMenu ref="menuRef" v-if="userStore.userInfo.labels.includes('ADMIN') || userStore.userInfo.labels.includes('MOD_' + server.id) || server.owner == userStore.userInfo.identity.id">
            <div v-if="!targetUser?.isMod" @click="banUser()">
                <Icon icon="fa-solid fa-hammer"/>
                <p>Bannir</p>
            </div>
            <div @click="toogleMod()" v-if="userStore.userInfo.labels.includes('ADMIN') || userStore.userInfo.identity.id == server.owner">
                <Icon icon="fa-solid fa-user-shield"/>
                <p v-if="!targetUser?.isMod">Nommer modérateur</p>
                <p v-else>Retirer les droits de modérateur</p>
            </div>
    </ContextMenu>

</template>
<script setup>
import User from '@/components/UI/User.vue';
import { ref } from 'vue';
import IconAction from '@/components/UI/IconAction.vue';
import ContextMenu from '@/components/UI/ContextMenu.vue';
import { useUserStore } from '@/stores/userStore';
import { IORequest } from '@/utils/IORequest';
import Events from '@/utils/Events';

const userStore = useUserStore();

const targetUser = ref(null);
const menuRef = ref(null);

function setTargetUser(user) {
    targetUser.value = user;
    if (menuRef.value && targetUser.value) {
        menuRef.value.show();
    }
}   

const props = defineProps({
    server: {
        type: Object,
        required: true
    }
});

function toogleMod() {
    if (!targetUser.value) return;
    IORequest("/OWNER/USERS/SWITCH_MOD", () => {
        console.log("Mod switched for user", targetUser.value.id);
    }, targetUser.value.id)
}

function banUser() {
    // : /MOD/USERS/BAN
    if (!targetUser.value) return;
    IORequest("/MOD/USERS/BAN", () => {
        console.log("User banned:", targetUser.value.id);
    }, targetUser.value.id);
    //TODO: CHECK THE userListConnected which have sameUser
}
</script>
<style scoped>

.container {
    display: flex;
    align-items: center;
    justify-content: space-between;
}
</style>