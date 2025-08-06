<template>
        <Tag color="var(--admin-color)" v-if="user.identity.isAdmin">Administrateur</Tag>
        <Tag color="var(--owner-color)" v-else-if="user.identity.isOwner">Propriétaire</Tag>
        <Tag color="var(--mod-color)" v-else-if="user.identity.isMod">Modérateur</Tag>
        <Tag color="var(--text-secondary)" v-else>Membre</Tag>
</template>
<script setup>
import Tag from '@/components/UI/Tag.vue';

const props = defineProps({
    user: {
        type: Object,
        required: true,
        default: {
            identity: {
                isAdmin: false,
                isMod: false,
                isOwner: false
            }
        }
    }
});
</script>
