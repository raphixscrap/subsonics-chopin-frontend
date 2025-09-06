<template>
    <Box padding="closed">
        <div class="container">
            <SubsonicsLogo/>
            <div ref="serverBox" class="server-box">
                 <Box ref="content" :overbox="showMenu" level="second" no-shadow padding="closed">
                        <div v-if="server" class="itm">
                            <ServerItem :server="server"/>
                            <div class="actions">
                                <ListenBox>{{ server.members.length + 1}}</ListenBox>
                                <IconAction ref="opener"  @click="showMenu = !showMenu" :icon="showMenu ? 'fa-solid fa-angle-up' : 'fa-solid fa-angle-down'"/>
                            </div>
                        </div>
                        <Error v-else><ServerItem/></Error>
                 </Box>
                 <div :style="`width: ${serverBox.offsetWidth}px !important;`" class="menu" v-if="showMenu">
                    <div class="menu-content">
                        <div>
                                 <p><Icon icon="fa-solid fa-users"/> Utilisateurs en ligne</p>
                            <div v-if="server" class="users-container">
                                <div v-if="server.members.length > 0" class="users-list">
                                    <GuildHeaderUsers :server="server"/>
                                </div>
                                <Info secondary v-else>Aucun utilisateur en ligne</Info>
                                </div>
                            </div>
                                <div class="server-actions">
                                    <Button v-if="gestion" @click="settings.open()"><Icon icon="fa-solid fa-gear"/>Gestion</Button>
                                    <Button :style="{width: gestion ? '' : '100%'}" @click="router.push(`/servers`)"><Icon icon="fa-solid fa-arrow-right"/>Changer de serveur</Button>
                                </div>
                            </div>
                </div>
                 <div v-if="showMenu" style="height: 10px;"></div> 
                <GuildSettings ref="settings" :server="server" v-if="server && gestion"/>
            </div>
        </div>
    </Box>
</template>
<script setup>
import SubsonicsLogo from '@/components/UI/SubsonicsLogo.vue';
import Box from '@/components/UI/Box.vue';
import ServerItem from '@/components/UI/Server.vue';
import IconAction from '../UI/IconAction.vue';
import ListenBox from '@/components/UI/ListenBox.vue';
import Error from '@/components/UI/Error.vue';
import Info from '@/components/UI/Info.vue';
import Button from '@/components/UI/Button.vue';
import { IORequest } from '@/utils/IORequest';
import events from '@/utils/Events';
import { useRouter } from 'vue-router';

import { ref, onMounted, onUnmounted } from 'vue';
import GuildHeaderUsers from '../Widget/Guild/GuildHeaderUsers.vue';
import GuildSettings from '../Widget/Guild/GuildSettings.vue';
import { useUserStore } from '@/stores/userStore';
import { useGlobalStore } from '@/stores/globalStore';
import Events from '@/utils/Events';

const userStore = useUserStore();

const server = ref(undefined)
const showMenu = ref(false);
const serverBox = ref(null);
const router = useRouter();
const content = ref(null);
const opener = ref(null);

var gestion = ref(false)
const globalStore = useGlobalStore();

const settings = ref(null);

events.on("UPDATE", () => {
    updateServerInfo();
})

onMounted(() => {
    updateServerInfo();
    window.addEventListener('resize', () => {
     showMenu.value = false; 
    });

    content.value.$el.addEventListener('pointerdown', (ev) => {
        if(ev.pointerType === 'mouse') return;
        if(opener.value.$el.contains(ev.target)) return;
        if(!showMenu.value) {
            showMenu.value = true;
        }
    });
})

onUnmounted(() => {
    window.removeEventListener('resize', () => {
     showMenu.value = false; 
    });
    userStore.userInfo.identity.isAdmin = null;
    userStore.userInfo.identity.isMod = null;
    userStore.userInfo.identity.isOwner = null;
});

function updateServerInfo() {
    IORequest("/GUILD/INFO", (data) => {
        server.value = data;
        document.title = data.name + " - Subsonics";
        globalStore.actualServer = data;
        userStore.userInfo.identity.isAdmin = userStore.userInfo.labels.includes('ADMIN');
        userStore.userInfo.identity.isMod = userStore.userInfo.labels.includes('MOD_' + server.value.id);
        userStore.userInfo.identity.isOwner = userStore.userInfo.identity.id == server.value.owner;
        gestion.value = userStore.userInfo.labels.includes('ADMIN') || userStore.userInfo.labels.includes('MOD_' + server.value.id) || userStore.userInfo.identity.id == server.value.owner;
        console.log("Server info updated");
        events.emit("GUILD_JOINED", data);
    })
    
}

Events.on("GUILD_LIST_UPDATE", (guilds) => {
    server.value = guilds.find(g => g.id === globalStore.lastGuild);
});


</script>
<style scoped>
.container {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 10px;
    height: 100%;
}

.itm {
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.actions {
    display: flex;
    align-items: center;
    gap: 10px;
}

.server-box {
    width: 100%;
    position: relative;
    display: inline-block;
}


.collapsed-box {
  height: auto;
}

.server-actions {
    display: flex;
    justify-content: space-between;
}

.server-actions p {
    margin: 0;
    font-size: 12px;
}

.menu {
    display: flex;
    flex-direction: column;
    gap: 10px;
    position: absolute;
    background-color: var(--tertiary);
    border-radius: 0px 0px 10px 10px;
    z-index: 1000;
}

.menu-content {
    padding: 0px 10px 10px 10px;
    display: flex;
    flex-direction: column;
    gap: 10px;
}
.users-container {
    position: relative;
    flex: 1;
    max-height: 20vh;
    overflow-y: auto;
}   

.users-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

</style>