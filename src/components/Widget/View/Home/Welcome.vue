<template>
    <div class="welcome-container">
    <div class="welcome">
        <Avatar img-class="avatar-welcome" :user-id='userStore.userInfo.identity.id' :avatar-url="userStore.userInfo.identity.avatar" />
        <div>
            <h2>Bienvenue, {{ userStore.userInfo.identity.global_name }} !</h2>
            <Motivation class="mot"/>
        </div>
    </div>
    <div class="welcome-actions">
        <Button icon="fa-question" @click="Events.emit('VIEW_HELP')">Conseil</Button>
        <Button icon="fa-history" @click="Events.emit('VIEW_HISTORY')">Historique personnel</Button>
    </div>
    </div>
</template>
<script setup>
import Avatar from '@/components/UI/Avatar.vue';
import { useUserStore } from '@/stores/userStore';
import Motivation from '@/components/Widget/View/Home/Motivation.vue';
import Button from '@/components/UI/Button.vue';
import Events from '@/utils/Events';

const userStore = useUserStore();

</script>
<style scoped>
.welcome {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: 20px;
}

.welcome-actions {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    justify-content: center;
    gap: 10px;
}

.welcome-container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 5px;
}

h2 {
    margin: 0;
}

p {
    margin: 10px 0;
    color: var(--text-secondary);
    font-size: 0.9em;
}

.mot {
    font-size: 0.8em;
    text-align: start;
}

@media screen and (max-width: 768px), screen and (max-height: 607px) {
   
    .welcome-actions {
       align-items: initial;
    }
}


</style>