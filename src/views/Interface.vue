<template>
    <SocketEnvironment>
        <div class="container">
             <GuildHeader/>
                <Box>
                    <Button @click="router.push('/servers')">Choisir un serveur</Button>
                    <Button @click="router.push('/terms')">Terms</Button>
                    <Button @click="router.push('/privacy')">Privacy</Button>
                    <Button @click="IORequest('/MOD/USERS/BAN', null, '582966873201704960')">Bannir Raphixscrap_</Button>
                    <Button @click="globalStore.toogleTheme()">Changer le thème</Button>
                    <p>{{ guildId }}</p>
                </Box>
                <Search/>
                <Account/>
        </div>
    </SocketEnvironment>
</template>
<script setup>
import Box from '@/components/UI/Box.vue';
import Button from '@/components/UI/Button.vue';
import SocketEnvironment from '@/utils/SocketEnvironment.vue';
import { watch } from 'vue';
import { useRouter } from 'vue-router';
import { useGlobalStore } from '@/stores/globalStore';
import { useUserStore } from '@/stores/userStore';
import { IOListener, IORequest } from '@/utils/IORequest';
import { onMounted, ref } from 'vue';
import Account from '@/components/Layout/Account.vue';
import events from '@/utils/Events.js';
import GuildHeader from '@/components/Layout/GuildHeader.vue';
import Search from '@/components/Layout/Search.vue';

const props = defineProps({
    guildId: {
        type: String,
        default: null
    }
});


const guildId = props.guildId;
if (!guildId) {
    globalStore.setLastGuild(null);
    router.push('/servers');
} 

const globalStore = useGlobalStore();
const userStore = useUserStore();
const router = useRouter();

watch(() => globalStore.isLoading, (value, oldValue) => {
    if(!value && oldValue != value) {
        loadInteface();
    }
})

onMounted(() => {
    if(!globalStore.isLoading) {
        loadInteface();
    } 
});

events.on("UPDATE", () => {
    checkGuildAvailability();
});

function loadInteface() {
    console.log("Loading interface")
    console.log("Guild ID:", guildId);
    checkGuildAvailability();
}

function checkGuildAvailability() {
    console.log("Checking guild availability for ID:", guildId);
   if(userStore.userInfo.guilds.filter(guild => guild.id === guildId).length === 0) {
        globalStore.setLastGuild(null);
        console.warn("Guild not found, redirecting to servers list.");
        router.push('/servers');
    } else {
        globalStore.setLastGuild(guildId);
        IORequest("/GUILD/JOIN", (response) => {
            if(response === true) {
                console.log("Successfully joined guild:", guildId);
                events.emit("GUILD_JOINED");
            } else {
                console.error("Failed to join guild:", response);
                globalStore.setLastGuild(null);
                router.push('/servers');
            }
        }, guildId);
    }
}





</script>
<style scoped>  

.container {
    padding: 15px;;;
    max-width: 400px;
    display: flex;
    flex-direction: column;
    gap: 20px;
}
</style>