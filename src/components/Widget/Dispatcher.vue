<template>
    <Box class="box" padding="closed">
        <Carousel only-mobile :auto-play="false" disable-arrow class="carousel">
           <Playlist/>
           <Queue class="dispatch-mobile"/>
           <AccountMobile mobile class="account"/>
        </Carousel>
    </Box>
</template>
<script setup>
import Box from '@/components/UI/Box.vue';
import Carousel from '@/components/UI/Carousel.vue';
import Playlist from '@/components/Layout/Playlist.vue';
import Queue from '@/components/Layout/Queue.vue';
import AccountMobile from '@/components/Widget/View/Home/AccountMobile.vue';

</script>
<style scoped> 
.carousel {
    flex: 1;
}

.box {
    display: flex;
    flex: 1;
    padding: 15px;
}


@media screen and (max-width: 1280px), screen and (max-height: 607px) {
    .box {
        padding-bottom: 5px;
    }
}
</style>