<template>
    <div>
    <Avatar v-for="member in members"
        :key="member.id"
        :user-id="member.id"
        :avatar-url="member.avatar"
        :isMod="member.isMod"
        :isOwner="member.isOwner"
        :isAdmin="member.isAdmin"
        :class="`avatar`"/>
        
    <Circle style="z-index: 10;" class="avatar" v-if="length > 4">+ {{ length - 4}}</Circle>
    </div>
   

</template>
<script setup>
import Avatar from '@/components/UI/Avatar.vue';
import Circle from '@/components/UI/Circle.vue';
import { ref, watch } from 'vue';

const props = defineProps({
    members: {
        type: Array,
        default: () => []
    },  
})

// ne garder que les quatres premiers membres
const length = ref(props.members.length);
const members = ref(props.members.slice(0, 4));

watch(() => props.members, (newMembers) => {
    members.value = newMembers.slice(0, 4);
    length.value = newMembers.length;
}, { immediate: true });

</script>
<style scoped>
div{
  display: flex;
  align-items: center;
}

.avatar {
  margin-left: -10px; /* Ajustez cette valeur pour contrôler le chevauchement */
}
</style>