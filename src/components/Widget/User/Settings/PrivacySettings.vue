<template>
    <p class="privacy">Toutes les données récupérées sont à des fins <strong>strictement</strong> nécessaires au bon fonctionnement de l'application.</p>

    <Button @click="openModal()"><Icon icon="fa-solid fa-trash"/> Supprimer mon compte</Button>
    <Modal icon="fa-solid fa-trash" ref="deleteAccountModal" title="Supprimer mon compte">
        <p class="warning">
            Êtes-vous sûr de vouloir supprimer votre compte ? <br/> 
            Cette action est irréversible et supprime vos playlists, votre historique, vos rôles ! <br/>
            <span class="text-second">Cependant, en vertu de la politique de confidentialité, votre identifiant Discord sera conservé ainsi que les informations générées par Subsonics.</span>
        </p>
        <div @click="deleteAccount = !deleteAccount" class="options">
        <input v-model="deleteAccount" type="checkbox" id="deleteAccount"/>
        <p class="text-second">Je suis sur de vouloir supprimer mon compte et toutes les données associées.</p>
        </div>
        <Button @click="closeModal()">Annuler</Button>
        <Button :disabled="!deleteAccount" @click="deleteAcc()">Confirmer la suppression</Button>
    </Modal>
    <div class="privacy-link">
        <p class="secondtext"><router-link to="/terms">Conditions d'utilisation</router-link> </p>
        <p class="secondtext"><router-link to="/privacy">Confidentialité</router-link></p>
    </div>
    
</template>
<script setup>
import Button from '@/components/UI/Button.vue';
import Events from '@/utils/Events';
import { ref } from 'vue';
import Modal from '@/components/UI/Modal.vue';
import { IORequest } from '@/utils/IORequest';
import { useRouter } from 'vue-router';
import { useGlobalStore } from '@/stores/globalStore';
import { useUserStore } from '@/stores/userStore';
import { useLoginStore } from '@/stores/loginStore';

const deleteAccount = ref(false);
const deleteAccountModal = ref(null);
const loginStore = useLoginStore();
const router = useRouter();

Events.on('modal:close', () => {
    deleteAccount.value = false; // Reset checkbox when modal is closed
});

function openModal() {
    deleteAccountModal.value.open()
}

function closeModal() {
    deleteAccountModal.value.close();
    deleteAccount.value = false; // Reset checkbox when modal is closed
}

function deleteAcc() {
    if (deleteAccount.value) {
        IORequest('/USER/DELETE', () => {
            loginStore.setToken(null); // Clear the token
            router.push("/login?message=" + encodeURIComponent("Votre compte a été supprimé avec succès."));
        });
    }
}
</script>
<style scoped>

.privacy {
    color: var(--text-secondary);
    font-size: 14px;
 
}

.privacy-link {
    display: flex;
    margin-top: 10px;
    gap: 10px;
    font-size: 12px;
}

.secondtext {
    color: var(--text-secondary);
    font-size: 12px;
    margin: 5px 0;
}

.text-second {
    color: var(--text-secondary);
    font-size: 12px;
    margin-top: 10px;
}   

.options {
    display: flex;
    align-items: center;
    gap: 10px;
    cursor: pointer;
}

.warning {
    color: var(--text);
    font-size: 14px;
    margin-bottom: 10px;
}   
</style>