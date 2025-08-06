<template>
    <div class="tag" :style="{ borderColor: props.color }">
        <Icon :color="props.color" icon="fa-circle fa-solid"/>
        <p><slot></slot></p>
    </div>
</template>
<script setup>
 const props = defineProps({
    color: {
        type: String,
        default: ''
    }
});
</script>
<style scoped>
.tag {
    border: 1px solid #ccc;
    border-radius: 20px;
    padding: 5px;
    margin: 0;
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 0.7em;
}

p {
    margin: 0;
    display: flex;
    align-items: center;
}

</style>