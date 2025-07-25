<template>
   <router-view/>
</template>
<script setup>
  import { onMounted } from 'vue'
  import { useGlobalStore } from '@/stores/globalStore';
  const globalStore = useGlobalStore();

  onMounted(() => {
    
  });
  console.log("Subsonics Chopin - App Vue Loaded");
  
</script>