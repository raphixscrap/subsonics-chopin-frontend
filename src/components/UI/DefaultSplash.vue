<template>
    <Splash>
        <Box :width="width" :style="`gap: ${props.gap};`" class="splash-box" box-class="splash-box">
            <slot></slot>
            
        </Box>
    </Splash>
</template>
<script setup>
import Splash from '@/components/UI/Splash.vue';
import Box from '@/components/UI/Box.vue';

const props = defineProps({
    gap: {
        type: String,
        default: '10px'
    },
    width: {
        type: String,
        default: ''
    }
})



</script>
<style scoped>

.splash-box {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    margin-left: 20px;
    margin-right: 20px;
}
</style>
