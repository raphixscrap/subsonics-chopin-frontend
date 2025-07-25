<script setup>
import DefaultSplash from '@/components/Layout/DefaultSplash.vue';

const defaultMessage = "On s'accorde et on prépare le concert !";

const props = defineProps({
    interuptionMessage: {
        type: String,
        default: null
    }
});


</script>
<template>
    <DefaultSplash>
            <h1 v-if="!interuptionMessage" class="separate"><Icon spin-pulse icon="fa-solid fa-spinner"/> Chargement de l'interface</h1>
            <h1 v-else><Icon icon="fa-solid fa-warning"/> Connexion interrompue</h1>
            <p v-if="interuptionMessage" class="retry"><Icon spin-pulse icon="fa-solid fa-spinner"/> Tentative de reconnexion en cours</p>
            <p v-if="interuptionMessage" class="error"><Icon icon="fa-solid fa-circle-xmark"/> {{ interuptionMessage }}</p>
            <p v-else>{{ defaultMessage }}</p>
    </DefaultSplash>
</template>
<style scoped>
.retry {
    font-size: 1.2em;
    margin-top: 10px;
}

.error {
    color: var(--text-error);
}

.separate {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
}
</style>