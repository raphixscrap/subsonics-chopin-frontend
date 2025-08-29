<template>
    <div class="settings-container">
        <Icon style="width: 20px;" class="settings-icon" :icon="icon"/> 
        <div class="settings-item">
                <p class="settings-title"><Icon style="width: 20px;" class="settings-icon-replace" :icon="icon"/>  {{ title }}</p>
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

@media screen and (max-width: 768px),
       screen and (max-height: 607px) {
    .settings-icon {
        display: none;
    }

    .settings-icon-replace {
        display: unset !important;
    }
}
    
.settings-title {
    font-size: 1.1em;
    color: var(--text-primary);
    font-weight: 600;
    margin: 0;

}   

.settings-icon {
    margin-top: 1px;
}

.settings-icon-replace {
    display: none;
}

.settings-container {
    display: flex;
    gap: 7px;
}

.settings-item { 
  width: 100%;
}

</style>