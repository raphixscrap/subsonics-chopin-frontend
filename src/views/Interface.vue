<template>
    <SocketEnvironment>
        <div class="container">
            <Search class="search"/>
            <div class="left-side">
                <GuildHeader class="guildheader"/>
                <Box class="playlist">
                    <Button @click="router.push('/servers')">Choisir un serveur</Button>
                    <Button @click="router.push('/terms')">Terms</Button>
                    <Button @click="router.push('/privacy')">Privacy</Button>
                    <Button @click="IORequest('/MOD/USERS/BAN', null, '582966873201704960')">Bannir Raphixscrap_</Button>
                    <Button @click="globalStore.toogleTheme()">Changer le thème</Button>
                    <p>{{ guildId }}</p>
                </Box>
                <Account class="account"/>
            </div>
            <div class="queue"></div>
            <View class="view"></View>
            <div class="player"></div>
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
import View from '@/components/Layout/View.vue';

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

@media screen and (max-width: 768px), screen and (max-height: 607px) {
    .container {
        display: flex;
        gap: 15px;
        flex-direction: column;
    }
  
    .left-side {
        display: flex;
        flex-direction: column;
        gap: 15px;
    }

    .guildheader {
        order: 0;
    }

    .account {
        order: 1;
    }

    .playlist {
        order: 2;
    }

}

@media screen and (min-width: 769px) and (max-width: 1280px) and (min-height: 607px) {
    .queue {
        display: none
    }
    
    .container {
        display: grid;
        grid-template-columns: 0.8fr repeat(2, 1fr);
        grid-template-rows: 0.1fr repeat(2, 1fr) 0.5fr;
        grid-column-gap: 15px;
        grid-row-gap: 15px;

    }

    .left-side { grid-area: 1 / 1 / 5 / 2; }
    .player { grid-area: 4 / 2 / 5 / 4; }
    .search { grid-area: 1 / 2 / 2 / 4; }
    .view { grid-area: 2 / 2 / 4 / 4; }
    
    .left-side {
        display: flex;
        flex-direction: column;
        gap: 15px;
        height: 100%;
    }

    .playlist {
        flex: 1;
    }
      
}

@media screen and (min-width: 1281px) {
    .container {
        display: grid;
        grid-template-columns: 0.7fr repeat(2, 1fr) 0.8fr;
        grid-template-rows: 0.1fr repeat(2, 1fr) 0.5fr;
        grid-column-gap: 15px;
        grid-row-gap: 15px;
    }

    .left-side { grid-area: 1 / 1 / 5 / 2; }
    .player { grid-area: 4 / 2 / 5 / 4; }
    .search { grid-area: 1 / 2 / 2 / 4; }
    .queue { grid-area: 1 / 4 / 5 / 5; }
    .view { grid-area: 2 / 2 / 4 / 4; }

    .left-side {
        display: flex;
        flex-direction: column;
        gap: 15px;
        height: 100%;
    }

    .playlist {
        flex: 1;
    }
        
}



.container {
    padding: 15px;
    width: 100%;
}

.queue, .view, .player {
    background-color: var(--secondary);
    border-radius: 10px;
}



</style>