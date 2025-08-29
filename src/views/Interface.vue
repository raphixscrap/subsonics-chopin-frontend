<template>
    <SocketEnvironment>
        <div class="container">
            <Search class="search"/>
            <div :class="'left-side' + (globalStore.isViewShowing ? ' hide' : '')">
                <GuildHeader class="guildheader"/>
                <Dispatcher class="dispatcher"/>
                <Account class="account"/>
            </div>
            <Box class="queue" padding="closed" ><Queue/></Box>
            <View :class="'view' + (!globalStore.isViewShowing ? ' hide' : '')"></View>
            <Player class="player"/>
        </div>
    </SocketEnvironment>
</template>
<script setup>
import SocketEnvironment from '@/utils/SocketEnvironment.vue';
import { watch } from 'vue';
import { useRouter } from 'vue-router';
import { useGlobalStore } from '@/stores/globalStore';
import { useUserStore } from '@/stores/userStore';
import { IORequest, IOListener } from '@/utils/IORequest';
import { onMounted, ref } from 'vue';
import Account from '@/components/Layout/Account.vue';
import events from '@/utils/Events.js';
import GuildHeader from '@/components/Layout/GuildHeader.vue';
import Search from '@/components/Layout/Search.vue';
import View from '@/components/Layout/View.vue';
import Dispatcher from '@/components/Widget/Dispatcher.vue';
import Queue from '@/components/Layout/Queue.vue';
import { loadLogic, updateChannel} from '@/utils/Logic';
import Player from '@/components/Layout/Player.vue';
import Box from '@/components/UI/Box.vue';
import { socket } from '@/socket';

const props = defineProps({
    guildId: {
        type: String,
        default: null
    }
});


loadLogic()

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
    globalStore.actualPlaylistId = null;
    if(!globalStore.isLoading) {
        loadInteface();
    } 
    IOListener("/CHANNEL/UPDATE", () => {
        updateChannel()
    })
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
                updateChannel();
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
        justify-content: space-between;
        flex-direction: column;
        padding: 0 !important;
    }
  
    .left-side {
        display: flex;
        flex-direction: column;
        flex: 1;
        gap: 15px;
        padding: 15px !important;
    }

    .guildheader {
        order: 0;
    }

    .account {
        order: 1;
    }

    .dispatcher {
        order: 2;
        flex: 1;
    }

    .hide {

        display: none !important;
    }

    .view {
        flex: 1;
        margin: 15px;
        animation: unfold 0.5s ease-in-out;
    }

    .account {
        display: none;
    }


    .search {
        margin: 15px;
        margin-bottom: 0;
    }

    .queue {
        display: none;
    }

}

@media screen and (min-width: 769px), screen and (max-width: 1280px), screen and (min-height: 607px) {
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

    .dispatcher {
        flex: 1;
    }

    .placeHolderView {
        display: none;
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

    .dispatcher {
        flex: 1;
    }

    .placeHolderView {
        display: none;
    }

    
    .queue {
        display: flex;
    }

}

.container {
    padding: 15px;
    width: 100vw;
}


.view {
    display: flex;
}


</style>