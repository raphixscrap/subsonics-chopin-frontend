<template>
   <div class="splash-container">
      <div class="splash-title">
         <LogoWhite class="img"/>
         <h1>Subsonics</h1>
      </div>
      <slot></slot> 
   </div>

</template>
<script setup>
import LogoWhite from '@/assets/LogoWhite.vue';


</script>
<style scoped>
   .splash-container {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      height: 100vh;
      width: 100vw;
      gap: 46px;
      background-color: var(--main); /* Example background color */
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
</style>