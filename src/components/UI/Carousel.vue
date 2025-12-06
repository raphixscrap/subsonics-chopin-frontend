<template>
    <div class="carousel">
        <div ref="wrapper" class="component-wrapper">
            <IconAction v-if="!disableArrow" class="carousel-arrow" icon="fa-solid fa-arrow-left" @click="changeSlot((actualIndex - 1 + allSlots.length) % allSlots.length, 'backward')" />
                <span class="component">
                    <Transition :name="direction" appear mode="out-in" backwards>
                        <span class="component-child" v-if="actualComponent" :key="actualIndex">
                             <component :is="actualComponent"></component>
                        </span>
                        <p v-else :key="'empty'"><Error>Aucun composant trouvé</Error></p>
                    </Transition>
                </span>
            <IconAction v-if="!disableArrow" class="carousel-arrow" icon="fa-solid fa-arrow-right" @click="changeSlot((actualIndex + 1) % allSlots.length, 'forward')" />
        </div>
        <div v-if="allSlots.length > 1 && ready" :class="props.onlyMobile ? 'onlymobile selector' : 'selector'">
            <IconAction @click="() => {changeSlot(allSlots.indexOf(slot))}" :class="{'notactive': actualIndex !== allSlots.indexOf(slot), 'point': true }" v-for="slot in allSlots" :key="allSlots.indexOf(slot)" v-if="allSlots" icon="fa-solid fa-circle" />
        </div>
    </div>
</template>
<script setup>
import { ref, useSlots, onMounted, watch, onUnmounted, nextTick } from 'vue';
import Error from '@/components/UI/Error.vue';
import IconAction from './IconAction.vue';

const actualIndex = ref(0);
const actualComponent = ref(null);

const wrapper = ref(null);
const direction = ref('')
const ready = ref(false);

const slots = useSlots();
const allSlots = ref(slots.default ? slots.default() : []);

const props = defineProps({
    disableArrow: {
        type: Boolean,
        default: false
    },
    autoPlay: {
        type: Boolean,
        default: true
    },
    onlyMobile: {
        type: Boolean,
        default: false
    }
});

// Detect the swipe of mobile

function changeSlot(newIndex, dir) {
    if(!dir) {
        dir = newIndex > actualIndex.value ? 'forward' : 'backward';
    }
    direction.value = dir;
    actualIndex.value = newIndex;
}

function handleTouchStart(ev) {
     
    const touch = ev.touches[0];
    const startX = touch.clientX;

    function handleTouchMove(ev) {
        const touch = ev.touches[0];
        const deltaX = touch.clientX - startX;
        if (deltaX > 5) {
            changeSlot((actualIndex.value - 1 + allSlots.value.length) % allSlots.value.length, "backward");
    
        } else if (deltaX < -5) {
            changeSlot((actualIndex.value + 1) % allSlots.value.length, "forward");
      
        }

        wrapper.value.removeEventListener('touchmove', handleTouchMove, false);
    }

    wrapper.value.addEventListener('touchmove', handleTouchMove, false);
}

watch(() => actualIndex.value, (newIndex) => {
    if (allSlots.value[newIndex]) {
        actualComponent.value = allSlots.value[newIndex];
    } else {
        actualComponent.value = null;
    }
});



onUnmounted(() => {
    actualIndex.value = 0; // Reset index when component is unmounted
    if(!props.autoPlay) return;
 
});

onMounted(() => {
   actualComponent.value = allSlots.value[0] || null;
 // Ajouter un écouteur pour l'événement load
   window.addEventListener('load', () => {
       nextTick(() => {
           updateSlots();
       });
   });

   // Ajouter un délai pour vérifier la taille de la fenêtre
   setTimeout(() => {
       nextTick(() => {
           updateSlots();
       });
   }, 10);
   wrapper.value.addEventListener('touchstart', handleTouchStart, false);
})


window.addEventListener('resize', () => {
    nextTick(() => {
        updateSlots();
    });
  
});

function updateSlots() {
  setTimeout(() => {
    allSlots.value = slots.default ? slots.default() : [];
    if(props.onlyMobile) {
        if (window.innerWidth > 1280) {
            direction.value = '';
            allSlots.value = allSlots.value[0] ? [allSlots.value[0]] : [];
            actualIndex.value = 0; // Reset index when resizing to desktop
            return;
        } else {
            if(window.innerWidth > 769 && window.innerHeight > 607) {
                if (actualComponent.value?.props?.mobile) {
                    actualIndex.value = 0; // Reset index when resizing to desktop
                }
            }
            allSlots.value.forEach((slot, index) => {
                if(typeof slot.props?.mobile !== 'undefined') {
                    if (slot.props.mobile == '' && (window.innerWidth > 769 && window.innerHeight > 607)) {
                        allSlots.value.splice(index, 1);
                    }
                }
               
            });
        }
        if(actualIndex.value >= allSlots.value.length) {
            actualIndex.value = 0; // Reset index when resizing to desktop
        }
    }
    ready.value = true;
    }, 100)
}
</script>
<style scoped>
.notactive {
    opacity: 0.3;
    transition: all 0.2s ease-out;
}

.selector {
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-51%);
    display: flex;
    gap: 5px;
    transition: all 0.3s ease;
}

.point {
    font-size: 12px;
}

.onlymobile {
    display: none !important;
    
}



.component-wrapper {
    display: flex;
    align-items: center;
    flex: 1;
    gap: 20px;
    width: 100%;
    max-height: 100%;
    position: relative;
}

.carousel {
   display: flex;
   flex-direction: column;
   flex: 1;
   width: 100%;
   max-height: 100%;
   position: relative;
}

.component {
    flex: 1;
    align-items: start;
    overflow-y: auto;
    width: 100%;
    height: 100%;
    max-height: 100%;
    position: relative;
    overflow-x: hidden;
}

.component-child {
    position: absolute;
    width: 100%;
    height: 100%;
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

@media screen and (max-width: 1280px),
       screen and (max-height: 607px) {
       
       .carousel-arrow {
          display: none;
       }

       .onlymobile {
           display: flex !important;
           position: relative;
           margin-top: 10px;
           justify-content: center;
           width: 100%;
       }
}

</style>