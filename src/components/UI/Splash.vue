<template>
   <div class="splash-container">
      <div class="splash-title">
         <LogoWhite class="img"/>
         <h1>Subsonics</h1>
      </div>
      <span class="high"><slot></slot></span>
      <span v-for="(note, index) in notes" 
         :key="index"
         class="note delayed" 
         :style="{ left: `${note.x}%`, top: `${note.y}%`, '--i': index }"
      >
         {{ note.value }}
      </span>
   </div>

</template>
<script setup>
import LogoWhite from '@/assets/LogoWhite.vue';
import { computed, ref } from 'vue';

var baseNote = ["♪", "♫", "♬", "♩", "♭", "♯"];
var notesCount = computed(() => {
   // Depends on the width with min of 5
   return Math.max(5, Math.floor(window.innerWidth / 100));
});
var notes = ref([]);

// fonction pour générer des positions non chevauchantes
function generateNotes() {
  let positions = [];
  notes.value = []; // réinitialiser les notes

  for (let i = 0; i < notesCount.value; i++) {
    let x, y;
    let safe = false;
    
    // essaie jusqu'à trouver une position correcte
    while (!safe) {
      x = Math.random() * 100;
      y = Math.random() * 100;
      safe = true;
      
      for (let pos of positions) {
        if (Math.abs(pos.x - x) < 10 && Math.abs(pos.y - y) < 10) {
          safe = false; // trop proche, rejeter
          break;
        }
      }
    }

    positions.push({x, y});
    notes.value.push({
      value: baseNote[i % baseNote.length],
      x: x,
      y: y
    });
  }
}

generateNotes();

</script>
<style scoped>
   .splash-container {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      position: relative;
      height: 100vh;
      width: 100vw;
      gap: 46px;
      background: linear-gradient(var(--main-active),var(--main), var(--main), var(--main-active));
      overflow: hidden;
   }

   .high {
      z-index: 100;
      width: 100%;
      display: flex;
      justify-content: center;
   }

   h1 {
      font-family: 'Gunship';
      font-size: 30px;
      color: white;
      user-select: none;

   }

   .img {
      width: 100px;
      height: 100px;
 
   }  

   .splash-title {
      display: flex;
      align-items: center;
   }

   .note {
      position: absolute;
      font-size: 75px;
      color: rgba(255, 255, 255, 0.2);
      animation: float 10s infinite linear;
      opacity: 0;
      user-select: none;
   }

   
   .delayed {
      animation-delay: calc(var(--i) * 0.2s);
   }

   @keyframes float {
      from {
         transform: translateY(100%) rotate(90deg);
         opacity: 0;
      }
      20% {
         opacity: 1;
      }
      to {
         transform: translateY(-10vh) rotate(360deg);
         opacity: 0;
      }
   }
</style>