<template>
    <div class="setting">
    <p class="text-secondary"><Icon icon="fa-solid fa-user-shield" /> Autoriser les utilisateurs avec un rôle spécifique</p>
    <Selector v-model="roleSelected" ref="roleSelector" v-if="roles.length > 0 && modalOpen">
      <Tag v-for="role in roles" :key="role.id" :value="role.id" :color="decimalToHex(role.color)">{{role.name.replace("@everyone", "Tout le monde (@everyone)")}}</Tag>
    </Selector>
    <Button @click="updateRole" icon="fa-solid fa-rotate">Mettre à jour</Button>
    <Success v-if="roleUpdated">Rôle mis à jour avec succès !</Success>
    </div>
</template>
<script setup>
import { onMounted, ref, watch } from 'vue';
import Selector from '@/components/UI/Selector.vue';
import { IORequest } from '@/utils/IORequest';
import Tag from '@/components/UI/Tag.vue';
import Events from '@/utils/Events';
import Button from '@/components/UI/Button.vue';
import Success from '@/components/UI/Success.vue';

const roles = ref([])
const roleSelector = ref(null);
const roleUpdated = ref(false); 
const roleSelected = ref(null);
const modalOpen = ref(false);

const props = defineProps({
    server: {
        type: Object,
        required: true
    }
});

//TODO: FINISH IMPLEMENTATION

onMounted(() => {
    actualizeRoles();
})

Events.on("modal:open", () => {
    actualizeRoles();
    modalOpen.value = true;
    roleUpdated.value = false;
})

Events.on("modal:close", () => {
    modalOpen.value = false;
    roleSelected.value = null;
    roleUpdated.value = false;
})

function actualizeRoles() {
    IORequest("/OWNER/ROLES/GET", (data) => {
         roles.value = data;
        roleSelected.value = null;
    });
}

function updateRole() {
    console.log(roleSelector.value?.firstSlot());   
    IORequest("/OWNER/ROLES/SET", (data) => {
        actualizeRoles();
        roleUpdated.value = true;
        setTimeout(() => {
            roleUpdated.value = false;
        }, 3000);
    }, roles.value.find(r => r.id === roleSelected.value) || null);
}

function decimalToHex(decimal) {
    if(decimal == 0) return "var(--quaternary)"; // Default color
    let hex = Number(decimal).toString(16);
    hex = "000000".substring(0, 6 - hex.length) + hex;
    return `#${hex}`;
}


</script>
<style scoped>
.text-secondary {
    color: var(--text-secondary);
    font-size: 0.875rem;
    margin-bottom: 0.5rem;
    text-decoration: underline;
    margin: 0;
}

.setting {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    margin-top: 0.5rem;
}
</style>