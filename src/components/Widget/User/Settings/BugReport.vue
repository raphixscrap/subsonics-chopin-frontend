<script setup lang="ts">
import Button from '@/components/UI/Button.vue';
import Selector from '@/components/UI/Selector.vue';
import { onMounted, ref, watch } from 'vue';
import { IORequest } from '@/utils/IORequest';
import Success from '@/components/UI/Success.vue';
import Events from '@/utils/Events.js';

const reportDesc = ref(null)
const category = ref(null); // Default category
const sended = ref(false);
const selector = ref(null);

const showForm = ref(false);

function sendReport() {
    if (reportDesc.value && category.value) {
        IORequest('/REPORT', (answer) => {
            if(answer) {
                sended.value = true;
                reportDesc.value = null;    
                category.value = null; // Reset category after sending
                showForm.value = false; // Hide the form after sending
            }
        }, {
            level: category.value,
            desc: selector.value.firstSlot().children + " - " + reportDesc.value
        })
    }
}

watch(reportDesc, (newValue) => {
    if (newValue) {
        sended.value = false; // Reset sent status when description changes
    }
});

Events.on('modal:close', () => {
    showForm.value = false; // Close the form when modal is closed
    reportDesc.value = null; // Reset the description
    category.value = null; // Reset the category
    sended.value = false; // Reset sent status
});

watch(showForm, (newValue) => {
    if (newValue) {
        reportDesc.value = null; // Reset description when form is shown
        category.value = null; // Reset category when form is shown
        sended.value = false; // Reset sent status when form is shown
    }
});

</script>

<template>
    <p>Si vous rencontrez un problème, vous pouvez le signaler via ce formulaire. Vous pouvez être contacté en cas de besoin par Raphix pour plus d'informations.</p>
    <Button v-if="!showForm" @click="showForm = !showForm" class="margin"><Icon icon="fa-solid fa-paper-plane" /> Faire un rapport de bug</Button>
    <Success class="margin" v-if="sended">Votre rapport a été envoyé avec succès</Success>
    <div v-if="showForm" class="report-content">
            <p>Catégorie</p>
            <Selector ref="selector" v-model="category">
                <option value="bug">Problème d'authentification (Déconnexion intempestive, Serveurs)</option>
                <option value="bug">Problème avec l'interface (Affichage)</option>
                <option value="bug">Problème avec le Bot Discord (Réponse vide, Erreur)</option>
                <option value="bug">Problème avec le Player (Musique)</option>
                <option value="bug">Problème de fonctionnalité (Non spécifié)</option>
                <option value="suggestion">Suggestion</option>
            </Selector>
            <p>Description</p>
            <textarea v-model="reportDesc" name="report-desc" class="report-desc"></textarea>
            <Button @click="sendReport()" :disabled="!reportDesc" id="report-send-confirm" class="report-send">Envoyer</Button>
    </div>
</template>
<style scoped>
    p {
        font-size: 0.8em;
        color: var(--text-secondary);
        margin: 10px 0;
    }   

    .report-content {
        width: 100%;
        display: flex;
        flex-direction: column;
        gap: 10px;
        animation: unfold 1.3s ease-in-out;
    }


    .report-content p {
        margin: 0;
        font-size: 0.9em;
        color: var(--text);
    }

    .margin {
        margin: 10px 0;
    }
    
</style>