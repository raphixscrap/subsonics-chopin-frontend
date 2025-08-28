<template>
   <router-view/>
</template>
<script setup>
  import { useGlobalStore } from '@/stores/globalStore';
  const globalStore = useGlobalStore();
  console.log("Subsonics Chopin - Welcome");
</script>