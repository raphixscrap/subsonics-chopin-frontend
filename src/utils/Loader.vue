<script setup>
import DefaultSplash from '@/components/UI/DefaultSplash.vue';

const defaultMessage = "On s'accorde et on prépare le concert !";
const connectMsg = "Erreur de connexion au serveur : xhr poll error"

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
            <h1 v-else-if="interuptionMessage == connectMsg"><Icon icon="fa-solid fa-circle-exclamation"/> Echec de connexion</h1>
            <h1 v-else><Icon icon="fa-solid fa-warning"/> Connexion interrompue</h1>
            <div class="separate-col">
                <p v-if="interuptionMessage" class="retry"><Icon spin-pulse icon="fa-solid fa-spinner"/> Tentative de reconnexion en cours</p>
                <p v-if="interuptionMessage" class="second">Si vous rencontrez des problèmes, contactez le support.</p>
            </div>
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

.separate-col {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 10px;

}

.separate-col p {
    margin: 0;
}

.second {
    font-size: 0.8em;
    color: var(--text-secondary);
}
</style>