<template>
    <div class="settings-container">
        <Icon style="width: 20px;" class="settings-icon" :icon="icon"/> 
        <div class="settings-item">
                <p class="settings-title">{{ title }}</p>
               <slot></slot>
        </div>
    </div>
</template>
<script setup>
defineProps({
    title: {
        type: String,
        default: 'Settings item'
    },
    icon: {
        type: String,
        default: 'fa-solid fa-cog'
    }
})
</script>
<style scoped>
    
.settings-title {
    font-size: 1.1em;
    color: var(--text-primary);
    font-weight: 600;
    margin: 0;

}   

.settings-icon {
    margin-top: 1px;
}

.settings-container {
    display: flex;
    gap: 7px;
}

.settings-item { 
  width: 100%;
}

</style>