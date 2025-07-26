<template>
    <Box padding="closed">
        <div class="container">
            <SubsonicsLogo/>
            <div class="server-box">
                 <Box ref="collapsedBoxRef" level="second" padding="closed">
                        <div v-if="server" class="itm">
                            <ServerItem :server="server"/>
                            <div class="actions">
                                <ListenBox>{{ server.members.length + 1}}</ListenBox>
                                <IconAction @click="showMenu = !showMenu" :icon="showMenu ? 'fa-solid fa-angle-up' : 'fa-solid fa-angle-down'"/>
                            </div>
                        </div>
                        <Error v-else><ServerItem/></Error>
                        <div v-if="showMenu">
                            <p>Other items</p>
                        </div>
                </Box>

            </div>
        </div>
    </Box>
</template>
<script setup>
import SubsonicsLogo from '@/components/UI/SubsonicsLogo.vue';
import Box from '@/components/UI/Box.vue';
import ServerItem from '@/components/Widget/ServerItem.vue';
import IconAction from '../UI/IconAction.vue';
import ListenBox from '@/components/UI/ListenBox.vue';
import Error from '@/components/UI/Error.vue';
import { IORequest } from '@/utils/IORequest';
import { ref, onMounted } from 'vue';
import events from '@/utils/Events';
import { watch } from 'vue';

const server = ref(undefined)
const showMenu = ref(false);



events.on("UPDATE", () => {
    updateServerInfo();
})

onMounted(() => {
    updateServerInfo();
})

function updateServerInfo() {
    IORequest("/GUILD/INFO", (data) => {
        server.value = data;
    })
}


</script>
<style scoped>
.container {
    display: flex;
    flex-direction: column;
    gap: 10px;;
}

.itm {
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.actions {
    display: flex;
    align-items: center;
    gap: 10px;
}

.server-box {
    width: 100%;
    position: relative;
    display: inline-block;
}


.collapsed-box {
  height: auto;
}

</style>