<template>
     <Modal ref="modal" icon="fa-solid fa-gear" title="Paramètres">
        <ModalTree title="Thème" icon="fa-solid fa-palette">
            <ThemeSelector />
        </ModalTree>
        <ModalTree title="Support" icon="fa-solid fa-headset">
            <BugReport/>
        </ModalTree>
        <ModalTree title="Mon compte & Confidentialité" icon="fa-solid fa-shield-halved">
            <PrivacySettings />
        </ModalTree>
       <ModalTree title="Informations" icon="fa-solid fa-circle-info">
            <InformationSettings/>
        </ModalTree>
    </Modal>
</template>
<script setup>
import Modal from '@/components/UI/Modal.vue';
import { ref, watch } from 'vue';
import ThemeSelector from '@/components/Widget/User/Settings/ThemeSelector.vue';
import ModalTree from '@/components/UI/ModalTree.vue';
import BugReport from './Settings/BugReport.vue';
import { useRouter } from 'vue-router';
import PrivacySettings from './Settings/PrivacySettings.vue';
import InformationSettings from './Settings/InformationSettings.vue';

const modal = ref(null);
const router = useRouter();



defineExpose({
    open() {
        if (modal.value) {
            modal.value.open();
        }
    },
    close() {
        if (modal.value) {
            modal.value.close();
        }
    }
});
</script>
<style scoped>

</style>