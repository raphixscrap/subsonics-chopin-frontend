<template>
    <div class="info">
        <p class="name">Chopin - Fait avec <IconAction @click="modal.open()" size="10px" color="var(--text-secondary)" icon="fa-solid fa-heart"/> par Raphix</p>
        <div class="version">
             <p>Frontend: {{ versionFrontend }}</p>
             <p>Backend: {{ versionBackend }}</p>
        </div>
        <Modal title="Merci" icon="fa-solid fa-heart" ref="modal">
            <div class="thanks">
                <Logo/>
            </div>
            <div class="text">
                <p>Subsonics a été développé avec ❤️ par Raphix et existe depuis le 9 avril 2023.</p>
            <p>❤️ Merci énormément  à tous le CLP en particulier :</p>
            <ul>
                <li>IcePlayer: Pour ses conseils, son "RAAAPHIX", sa confiance accordée et pour avoir créer le CLP</li>
                <li>Gabouille : Pour ses conseils, sa bonne humeur, pour le magnifique logo et pour m'avoir aider à redesigner le site.</li>
                <li>Roman: Pour ses conseils de musique mais aussi de vie, sa créativité et sa musique plus qu'excellente !</li>
                <li>Mido : Pour son soutien plus que légendaire et d'être à mes côtés en toute circonstance ! (il a même l'application Subsonics !!!)</li>
                <li>Immudelki : Pour ses conseils de vie, sa sagesse et d'avoir fait un petit jeu d'interface qui a bercé mon enfance</li>
                <li>Alexmario : Pour sa compagnie et son talent indéniable et indétroné sur tout ce qui touche !</li>
                <li>Ava : Pour ses conseils de vie, sa sagesse et d'avoir toujours été là pour moi !</li>
                <li>DarkGuillaume : Pour sa créativité, et ... SHADOW !!!!!</li>
                <li>Mako : Pour son humour, sa bonne humeur et d'être le saint patron des mouettes !</li>
                <li>Et à tous les autres qui ont contribué à ce projet, que ce soit par des conseils, des idées ou simplement en étant là !</li>
            </ul>
            <p>Un petit peu d'histoire sur Subsonics :</p>
            <ul>
                <li>Première version nommée "Bot", accompagné de son application "Manager", ayant marqué les prémices de Subsonics.</li>
                <li>Deuxième version nommée "Web", avec une interface Web et l'ajout de beaucoup de fonctionnalités.</li>
                <li>Troisième version nommée "Chopin", avec une refonte complète de l'interface, une architecture améliorée et une expérience utilisateur optimisée.</li>
            </ul>
            <p>Merci d'utiliser Subsonics ^^ !</p>
            <p>Raphaël.P dit "Raphix"❤️</p>
            </div>
            
        </Modal>
    </div>         

</template>
<script setup>
import IconAction from '@/components/UI/IconAction.vue';
import { version as versionFrontend } from '@/../package.json';
import { IORequest } from '@/utils/IORequest';
import { onMounted } from 'vue';
import { ref } from 'vue';
import Modal from '@/components/UI/Modal.vue';
import Logo from '@/components/UI/Logo.vue';
import Avatar from '@/components/UI/Avatar.vue';

const modal = ref(null);

const versionBackend = ref("X.X.X"); 

onMounted(() => {
    IORequest("/VERSION", (data) => {
        versionBackend.value = data;
    });
})


</script>
<style scoped>

.text {
    color: var(--text-secondary);
    font-size: 12px;
    margin: 5px 0;
}

.name {
    font-size: 12px;
    color: var(--text-secondary);
    margin: 10px 0 0 0;
    display: flex;
    gap: 4px;
}

@media screen and (max-width: 768px),
       screen and (max-height: 607px) {
       
    .name {
        flex-direction: column;
        align-items: center;
    }
}

.info {
    display: flex;
    width: 100%;
    justify-content: space-between;
    align-self: center;
    gap: 5px;
}

.version {
    display: flex;
    align-items: center;
    gap: 10px;
    margin: 5px 0 0 0 ;
}

.version p {
    margin: 0;
    font-size: 12px;
    text-align: center;
    color: var(--text-secondary);
}   

.thanks {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
}
</style>