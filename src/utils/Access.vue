<template>
</template>
<script setup>

import { useRouter } from 'vue-router';
import { useUserStore } from '@/stores/userStore';
import { useGlobalStore } from '@/stores/globalStore';

const userStore = useUserStore();
const globalStore = useGlobalStore();
const router = useRouter();

console.log("Access Vue Loaded");

console.log(globalStore.lastGuild + "LAST GUILD FROM ACCESS VUE");
if(!globalStore.lastGuild && globalStore.lastGuild !== null) {
    router.push("/servers");
} else {
    router.push(`/servers/${globalStore.lastGuild}`);
}



</script> 