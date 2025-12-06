<template>
  <div class="player-container">
  <section class="player-deck">
    <Box box-class="player-box" padding="closed">
      <div class="player">
        <div class="player-line">
        <VideoList :player-offline="!online" :video="video" />
        <ActualChannel/>
        </div>
        <DurationBar ref="durationBar" :buffering="buffering" :pause="pause" class="duration-bar" @seek="seek" :offline="!online || !video" :current-time="currentTime" :total-duration="totalDuration" />
        <div class="actions">
            <div v-if="online" class="actions-div">
              <CustomIcon title="En boucle" :active="loop" @click="toggleLoop"><Loop active icon="fa-solid fa-sync"/></CustomIcon>
              <CustomIcon title="Lecture aléatoire" :active="shuffle" @click="toggleShuffle"><Shuffle icon="fa-solid fa-shuffle"/></CustomIcon>
            </div>
            <span v-else></span>
            <div :class="{'actions-div': true, 'offline': !online || !video}" >
              <Backward title="Précédent" @click="backward" :class="{'playIcon': online && video, 'itm-sec': true, 'enabled': online}" class="itm-sec" icon="fa-solid fa-backward-step"/>
              <div @click="togglePause()" :class="{'playIcon': online && video, 'itm-main': true}">
                <Play  v-if="pause || !online"/>
                <Pause v-else/>
              </div>
              <Forward title="Suivant" @click="forward" :class="{'playIcon': online && video, 'itm-sec': true, 'enabled': online}"  class="itm-sec" icon="fa-solid fa-forward-step"/>
            </div>
            <div v-if="online" class="actions-div">
              <CustomIcon title="Changer de salon" @click="changeChannel"><Hand icon="fa-solid fa-hand"/></CustomIcon>
              <CustomIcon title="Déconnecter" @click="disconnect"><Disconnect icon="fa-solid fa-phone-slash"/></CustomIcon>
            </div>
            <span v-else></span>
        </div>
      </div>
    </Box>
  </section>
  <div class="player-placeholder" :style="{ height: playerHeight + 'px' }"></div>
  <div :class="{'player-mobile-container': true, 'player-mobile-container-open': playerOpen}">
  <section @click="togglePlayerOpen" ref="playerMobile" v-if="online" :class="{'player-mobile-unfold': playerOpen, 'player-mobile': true}">
    <div v-show="playerOpen" class="player-menu">
      <DurationBar ref="durationBar" mobile :buffering="buffering" :pause="pause" class="duration-bar" @seek="seek" :offline="!online || !video" :current-time="currentTime" :total-duration="totalDuration" />
      <span class="actions-container">
      <div :class="{'actions-div': true, 'offline': !online || !video}" >
              <Backward title="Précédent" @click="backward" :class="{'playIcon': online && video, 'itm-sec': true, 'enabled': online}" class="itm-sec" icon="fa-solid fa-backward-step"/>
              <div @click="togglePause()" :class="{'playIcon': online && video, 'itm-main': true}">
                <Play  v-if="pause || !online"/>
                <Pause v-else/>
              </div>
              <Forward title="Suivant" @click="forward" :class="{'playIcon': online && video, 'itm-sec': true, 'enabled': online}"  class="itm-sec" icon="fa-solid fa-forward-step"/>
      </div>
      </span>
      <ActualChannel/>
      <div class="button-div" v-if="online" >
          <CustomIcon title="En boucle" :active="loop" @click="toggleLoop"><Loop active icon="fa-solid fa-sync"/></CustomIcon>
          <CustomIcon title="Lecture aléatoire" :active="shuffle" @click="toggleShuffle"><Shuffle icon="fa-solid fa-shuffle"/></CustomIcon>
          <CustomIcon title="Changer de salon" @click="changeChannel"><Hand icon="fa-solid fa-hand"/></CustomIcon>
          <CustomIcon title="Déconnecter" @click="disconnect"><Disconnect icon="fa-solid fa-phone-slash"/></CustomIcon>
      </div>
    </div>
    <div :class="{'player-mobile-bar': playerOpen, 'player-mobile-fold': !playerOpen}">
          <div v-if="online"  ref="playerMobileToggle">
            <IconAction v-if="!playerOpen" icon="fa-angle-up"/>
            <IconAction v-else icon="fa-angle-down"/>
          </div>
          <VideoList v-if="!playerOpen" mobile :player-offline="!online" :video="video" />
          <Video mobile v-else :video="video" />
      </div>
  </section>
  <section v-else ref="playerMobile" class="player-mobile offline">
     <span class="offline-message">
        <p>Subsonics est hors-ligne</p>
        <p class="text-secondary">Connectez vous à un salon vocal du serveur Discord : {{ globalStore.actualServer ? globalStore.actualServer.name : '' }}</p>
      </span>
      <ActualChannel/>
  </section>

  </div>
  </div>
</template>
<script setup>
import Play from '@/assets/Icons/Play.vue';
import Box from '../UI/Box.vue';
import DurationBar from '../UI/DurationBar.vue';
import VideoList from "../UI/VideoList.vue";
import { onMounted, ref, watch } from 'vue';
import Forward from '@/assets/Icons/Forward.vue';
import Backward from '@/assets/Icons/Backward.vue';
import Loop from '@/assets/Icons/Loop.vue';
import Shuffle from '@/assets/Icons/Shuffle.vue';
import Hand from '@/assets/Icons/Hand.vue';
import Disconnect from '@/assets/Icons/Disconnect.vue';
import CustomIcon from '../UI/CustomIcon.vue';
import Pause from '@/assets/Icons/Pause.vue';
import IconAction from '../UI/IconAction.vue';
import Video from '../UI/Video.vue';
import Tag from '../UI/Tag.vue';
import { onClickOutside } from '@vueuse/core';
import { useGlobalStore } from '@/stores/globalStore';
import { IOListener, IORequest } from '@/utils/IORequest';
import { useResizeObserver } from '@vueuse/core'
import ActualChannel from '../Widget/View/Player/ActualChannel.vue';
import { socket } from '@/socket';
import Events from '@/utils/Events';
const globalStore = useGlobalStore();

const playerInstance = ref(null);
const currentTime = ref(0);
const totalDuration = ref(0);
const pause = ref(true);
const online = ref(false); // This should be set based on the actual online status of the player
const loop = ref(false);
const shuffle = ref(false);
const video = ref(null);
const playerOpen = ref(false);
const durationBar = ref(null);
const buffering = ref(false);

const playerMobile = ref(null);
const playerMobileToggle = ref(null);
const playerHeight = ref(0);

IOListener("/PLAYER/UPDATE", (response) => {
   updatePlayer(response)
})

Events.on("GUILD_JOINED", () => {
  askUpdate()
})

Events.on("player:needUpdate", () => {
   Events.emit("player:update", playerInstance.value);
})

function askUpdate() {
  IORequest("/PLAYER/STATE", (response) => {
    console.log("Ask Player Update")
    updatePlayer(response)
  })
}

function updatePlayer(player) {
    if(player) {
      online.value = player.playerState;
      pause.value = player.paused;
      currentTime.value = player.duration ? player.duration : 0;
      totalDuration.value = player.current ? player.current.duration : 0;
      video.value = player.current;
      shuffle.value = player.shuffle;
      loop.value = player.loop;
      buffering.value = player.playerState == "buffering";
      if(durationBar.value) {
          durationBar.value.updateLocalValues();
      }
      playerInstance.value = player;
    } else {
      online.value = false;
      pause.value = true;
      currentTime.value = 0;
      totalDuration.value = 0;
      video.value = null;
      shuffle.value = false;
      loop.value = false;
      buffering.value = false;
      playerInstance.value = null;
    }
    Events.emit("player:update", player);
}
function togglePlayerOpen(event) {
  if(!playerOpen.value || playerMobileToggle.value.contains(event.target)) {
      if (playerOpen.value) {
      // player est ouvert → on ferme avec animation
      const container = playerMobile.value.parentElement; // .player-mobile-container
      container.classList.add('slide-out');

      container.addEventListener('animationend', () => {
        container.classList.remove('player-mobile-container-open');
        container.classList.remove('slide-out');
        playerOpen.value = false;
      }, { once: true });

    } else {
      // player est fermé → on ouvre normalement
      playerOpen.value = true;
      playerMobile.value.parentElement.classList.add('player-mobile-container-open');
    }
  }

}


function togglePause() {
  IORequest("/PLAYER/PAUSE", (data) => {
    console.log("Player pause toggled:", data);
  })
}

function toggleLoop() {
  IORequest("/PLAYER/LOOP", (data) => {
    console.log("Player loop toggled:", data);
  })
}

function toggleShuffle() {
  IORequest("/PLAYER/SHUFFLE", (data) => {
    console.log("Player shuffle toggled:", data);
  })
}

function disconnect() {
  IORequest("/PLAYER/DISCONNECT", (data) => {
    console.log("Player disconnected:", data);
  })
}

function changeChannel() {
 IORequest("/PLAYER/CHANNEL/CHANGE", (data) => {
    console.log("Player channel changed:", data);
  })
}

function backward() {
  IORequest("/PLAYER/BACKWARD", (data) => {
    console.log("Player backward:", data);
  })
}

function forward() {
  IORequest("/PLAYER/FORWARD", (data) => {
    console.log("Player forward:", data);
  })
}

onMounted(() => {
  if(video.value) {
    totalDuration.value = video.value.duration;
  }
  socket.removeListener("/PLAYER/STATE")
  askUpdate()

})


useResizeObserver(playerMobile, (entries) => {
  if(playerOpen.value) return;
  playerHeight.value = playerMobile.value.offsetHeight;
})

onClickOutside(playerMobile, () => {
  if (playerOpen.value) {
    playerOpen.value = false;
  }
});

function seek(time) {
  IORequest("/PLAYER/SEEK", (data) => {
    console.log("Player seeked:", data);
  }, { time: time })
}

watch(() => video.value, () => {
  if(video.value) {
    totalDuration.value = video.value.duration;
  }
});



</script>
<style scoped>

.button-div {
  display: flex;
  align-items: center;
  gap: 20px;
  margin: 0px 10px;
  justify-content: center;

}

.player-container {
  flex: 1;
   transition: all 0.3s ease-in-out;
}

.duration-bar {
    margin: 0 10px ;
}

.actions {
    display: flex;
    justify-content: space-between;
    gap: 10px;
    width: 100%;
}

.offline {
  --main: var(--tertiary);
  --text: #757575 ;
}

.enabled {
  --main: var(--main-hover) !important;
}

.player {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  flex: 1;
 
}

.playIcon {
   --text: #ffffff;
}

.itm-sec {
  cursor: pointer;
}

.itm-sec:hover  && .playIcon {
  --main: var(--main-hover);
}

.itm-sec:active  && .playIcon {
  --main: var(--main-active);
}

.itm-main {
   padding: 15px;
   border-radius: 100%;
   background: var(--main);
   display: flex;
   align-items: center;
   justify-content: center;
   cursor: pointer;
   transition: all 0.3s ease-in-out;
}

.itm-main:hover && .playIcon {
  background: var(--main-hover);
}

.itm-main:active && .playIcon {
  background: var(--main-active);
}


.actions-div {
    display: flex;
    align-items: center;
    gap: 15px;
    margin: 0px 10px;

}

.player-deck {
  display: flex;
  flex: 1;
}

.player-mobile {
  display: none;
 
}

.player-box {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;

}

.player-placeholder {
   display: none;
} 


.player-line {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}


@media screen and (max-width: 768px),
       screen and (max-height: 607px) {
  .player-mobile {
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: var(--main);
    padding: 10px;
    gap: 15px;
    font-size: 0.7em;
    border-radius: 10px;
       margin: 0px 15px 15px 15px;
    transition: all 0.3s ease;
     flex: 1;
  
  }

  .player-mobile-container-open {
    animation: slideIn 0.5s forwards;
  }

  @keyframes slideIn {
    from{
      bottom: -500px;
    }
    to {
      bottom: 0;
    }
  }

    .player-mobile-container-open.slide-out {
    animation: slideOut 0.5s forwards ease-in-out;
  }

  @keyframes slideOut {
    from {
      bottom: 0;
    }
    to {
      bottom: -400px; /* même valeur que slideIn mais inversée */
    }
  }

  .enabled {
    --main: var(--text) !important;
  }

  .offline {
    justify-content: space-between;
  }

  .offline-message p {
    font-size: 1.1em;
    margin: 0;
  }

  .offline-message {
    display: flex;
    flex-direction: column;
    gap: 5px;
    width: 50%;
  }

  .text-secondary {
    color: var(--text);
    font-size: 0.9em !important;
  }

  .actions-container{
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .player-mobile-container {
    width: 100vw;
      z-index: 2000;
    position: fixed;
    display: flex;
    bottom: 0;
  }

  .player-placeholder {
      display: block;
      margin: 0px 15px 15px 15px;
  }

  .player-menu {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 25px;
  }

  .player-mobile-unfold {
      margin: 0 !important;
      border-radius: 10px 10px 0 0 !important;
      flex-direction: column-reverse;
      justify-content: space-between;
      z-index: 2000;
      position: relative;
      overflow: hidden;
      padding: 10px 10px 20px 10px;
      background-color: var(--tertiary);

  }

  .player-mobile-fold {
        display: flex;
        flex-direction: row-reverse;
        gap: 10px;
        align-items: center;
        width: 100%;
  }

  .player-mobile-bar {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 5px;
    width: 100%;
  }

  .player {
    flex: 0;
  }

  .itm-main {
    --main: var(--quaternary);
    --text: var(--tertiary);
  }

  .playIcon {
    --main: var(--primary-inverse);
    --text: var(--text-inverse);
  }

  .itm-sec {
    --text: var(--primary-inverse);
  }


  .player-deck {
    display: none;
  }


}


</style>