<template>
    <div>
        <img :src="`https://cdn.discordapp.com/avatars/${userId}/${avatarUrl}`" alt='User Avatar'>
        <Icon v-if="tag === 'admin'" style="color: var(--admin-color);" icon="fa-solid fa-star" class="tag" />
        <Icon v-if="tag === 'owner'" style="color: var(--owner-color);" icon="fa-solid fa-crown" class="tag" />
        <Icon v-if="tag === 'mod'" style="color: var(--mod-color);" icon="fa-solid fa-shield-halved" class="tag" />
    </div>



</template>
<script setup>
import { computed } from 'vue';

const props = defineProps({
    userId: {
        type: String,
        required: true
    },
    avatarUrl: {
        type: String,
        required: true
    },
    isMod: {
        type: Boolean,
        default: false
    },
    isOwner: {
        type: Boolean,
        default: false
    },
    isAdmin: {
        type: Boolean,
        default: false
    }
}); 

const tag = computed(() => {
    if (props.isAdmin) return 'admin';
    if (props.isOwner) return 'owner';
    if (props.isMod) return 'mod';
    return '';
});

</script>
<style scoped>
img {
    border-radius: 100%;
    width: 50px;
    height: 50px;
    object-fit: cover;
    background-color: var(--main);
}

div {
    position: relative;
    display: inline-block;
}

.tag {
    position: absolute;
    bottom: 0;
    right: 0;
    font-size: 0.8em;
    color: white;
    border-radius: 50%;
    padding: 2px 5px;
}
</style>