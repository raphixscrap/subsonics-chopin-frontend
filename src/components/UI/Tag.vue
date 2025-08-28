<template>
    <div class="tag" :style="{ borderColor: props.color }">
        <Icon :color="props.color" :icon="props.icon"/>
        <p><slot></slot></p>
    </div>
</template>
<script setup>
 const props = defineProps({
    color: {
        type: String,
        default: ''
    },
    icon: {
        type: String,
        default: 'fa-circle fa-solid'
    }
});
</script>
<style scoped>
.tag {
    border: 1px solid #ccc;
    border-radius: 20px;
    padding: 5px 6px;
    margin: 0;
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 0.7em;
    width: fit-content;
}

p {
    margin: 0;
    display: flex;
    align-items: center;
}

</style>