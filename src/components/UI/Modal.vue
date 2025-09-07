<template>
    <Teleport to="body">
    <div ref="modal" class="modal-overlay">
        <div ref="modalContent" class="modal">
            <div class="modal-header">
                <div class="modal-title">
                    <Icon font-size="1.5em" v-if="icon" :icon="icon" />
                    <p>{{ title }}</p>
                </div>
                <IconAction @click="close()" icon="fa-solid fa-xmark" />
            </div>
            <div class="modal-content">
                <slot></slot>
            </div>
        </div>
    </div>
    </Teleport>
</template>
<script setup>

import IconAction from '../UI/IconAction.vue';
import { onMounted, onUnmounted, ref } from 'vue';
import Events from '@/utils/Events';

const modal = ref(null);
const modalContent = ref(null);

// Close the modal when clicking outside of it

onMounted(() => {
    document.addEventListener('pointerdown', handleClickOutside);
});

onUnmounted(() => {
    document.removeEventListener('pointerdown', handleClickOutside);
});

// Only clicking modal-overlay but not modal-content will close the modal
function handleClickOutside(event) {
    if (event.pointerType === "mouse" && event.target === modal.value && modalContent.value && !modalContent.value.contains(event.target)) {
        close();
    }
}

const props = defineProps({
    title: {
        type: String,
        default: 'Modal Title'
    },
    icon: {
        type: String,
        default: null
    }
    
})  

function close() {
    if (modal.value) {
        modal.value.style.display = 'none';
    }
    Events.emit('modal:close');
}

function open() {
    if (modal.value) {
        modal.value.style.display = 'flex';
    }
    Events.emit('modal:open');
}

defineExpose({
    open,
    close
});

</script>
<style scoped>

.modal-content {
    padding: 0 20px 20px 20px;
    color: var(--text-primary);
    display: flex;
    flex-direction: column;
    overflow-y: auto;
    max-height: 75vh;
    gap: 10px;
}

.modal-title {
    display: flex;
    align-items: center;
    gap: 10px;


}

.modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid var(--border);
    background-color: var(--primary);
    border-radius: 10px 10px 0px 0px ;
    padding: 20px;
}

.modal {
    background-color: var(--secondary);
    border-radius: 10px;
    display: flex;
    flex-direction: column;
    gap: 15px;
    max-width: 600px !important;
    width: 100%;
    
    max-width: 90%;
    margin-right: 15px;
    margin-left: 15px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);

    animation: appear 0.2s ease-in-out;
    animation-fill-mode: forwards;
    
}
.modal p {
    margin: 0px;
    font-size: 1.3em;
    font-weight: 600;
}   

.modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    backdrop-filter: blur(5px);
    display: none;
    align-items: center;
    justify-content: center;
    z-index: 3500;
}



</style>
