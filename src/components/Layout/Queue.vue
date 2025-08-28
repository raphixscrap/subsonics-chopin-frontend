<template>
    <section class="queue-div">
        <Glider v-model="selectedTab">
            <span>Liste de lecture</span>
            <span>Historique</span>
        </Glider>
        <div class="list-wrapper">
        <Transition :name="direction">
            <component :is="selectedTab === 0 ? NextList : PreviousList" :key="selectedTab" :online="online" :nextList="nextList" :previousList="previousList"></component>
        </Transition>
        </div>
           
    </section>
</template>
<script setup>
    import { useRouter } from 'vue-router';
    import { useGlobalStore } from '@/stores/globalStore';
    import { useUserStore } from '@/stores/userStore';
    import { IORequest } from '@/utils/IORequest';
    import Glider from '../UI/Glider.vue';
    import VideoList from '../UI/VideoList.vue';
    import { onMounted, ref, watch } from 'vue';
    import Events from '@/utils/Events';
    import IconAction from '../UI/IconAction.vue';
    import { useId } from "vue"
    import VideoQueue from '../UI/VideoQueue.vue';
    import NextList from '../Widget/Queue/NextList.vue';
    import PreviousList from '../Widget/Queue/PreviousList.vue';

    const router = useRouter();
    const globalStore = useGlobalStore();
    const userStore = useUserStore();
    const online = ref(false);
    const nextList = ref(null)
    const previousList = ref(null)
    const direction = ref('forward')

    const id = useId()
    const selectedTab = ref(0)

    Events.on("player:update", (player) => {
        if(player) nextList.value = player.next;
        if(player) previousList.value = player.previous;
        if(player) online.value = player.playerState
    })

    onMounted(() => {
        Events.emit("player:needUpdate");

    })

    watch(selectedTab, (newTab, oldTab) => {
    if (newTab > oldTab) {
        direction.value = 'forward';   // glide vers la gauche
    } else if (newTab < oldTab) {
        direction.value = 'backward';  // glide vers la droite
    }
    });

    

</script>
<style scoped>

.list-wrapper {
  position: relative; /* conteneur pour les sections absolues */
  width: 100%;
  height: 100%;
  overflow-x: hidden;
  overflow-y: auto;
  flex: 1;
  display: flex;
}

/* Forward animation */
.forward-enter-active {
  animation: slide-left-in 0.3s forwards;
}
.forward-leave-active {
  animation: slide-left-out 0.3s forwards;
}

/* Backward animation */
.backward-enter-active {
  animation: slide-right-in 0.3s forwards;
}
.backward-leave-active {
  animation: slide-right-out 0.3s forwards;
}

/* Keyframes */
@keyframes slide-left-in {
  from { transform: translateX(100%); opacity: 0; }
  to   { transform: translateX(0); opacity: 1; }
}
@keyframes slide-left-out {
  from { transform: translateX(0); opacity: 1; }
  to   { transform: translateX(-100%); opacity: 0; }
}
@keyframes slide-right-in {
  from { transform: translateX(-100%); opacity: 0; }
  to   { transform: translateX(0); opacity: 1; }
}
@keyframes slide-right-out {
  from { transform: translateX(0); opacity: 1; }
  to   { transform: translateX(100%); opacity: 0; }
}

/* Ce bloc empêche l'animation au premier montage */
.slide-appear-from,
.slide-appear-to,
.slide-appear-active {
  transition: none !important;
}

.queue-div {
    display: flex;
    flex: 1;
    flex-direction: column;
    background-color: var(--background);
    border-radius: 9px;
    gap: 10px;
}




@media screen and (max-width: 768px),
       screen and (max-height: 607px) {
   
}
</style>