<template>
    <div>
        <img :class="imgClass ? imgClass : mobile ? 'avatar-mobile' : 'img'" :style="width ? `width: ${width}; height: ${height};` : ''" :src="`https://cdn.discordapp.com/avatars/${userId}/${avatarUrl}`" alt='User Avatar'>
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
    },
    width: {
        type: String,
        default: null
    },
    height: {
        type: String,
        default: null
    },
    imgClass: {
        type: String,
        default: ''
    },
    mobile: {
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
.img {
    border-radius: 100%;
    width: 50px;
    height: 50px;
    object-fit: cover;
    background-color: var(--main);
}

img {
    border-radius: 100%;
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

.avatar-welcome {
    width: 100px !important;
    height: 100px !important;
    object-fit: cover;
    background-color: var(--main);
}

@media screen and (max-width: 768px),
       screen and (max-height: 607px) {
    .avatar-welcome {
        width: 80px !important;
        height: 80px !important;
    }
}


</style>