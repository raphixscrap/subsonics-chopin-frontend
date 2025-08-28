<template>
    <section class="advice">
        <h2>☀️ Conseils du moment</h2>
        <div class="advice-list">
            <AdviceItem v-for="(advice, index) in randomAdvice" :key="index" :text="advice.text" :icon="advice.icon" />
        </div>
    </section>
</template>
<script setup>
import { onMounted, ref } from 'vue';
import AdviceItem from '@/components/Widget/View/Home/AdviceItem.vue';

const adviceList = ref([
    {
    text: "Les recherches acceptent aussi les liens YouTube, SoundCloud et Spotify.",
    icon: "fa-search"
},
{
    text: "Jouez vos propres musiques en cliquant sur le petit nuage à côté de la barre de recherche.",
    icon: "fa-cloud-upload"
},
{
    text: "Faites attention à ne pas couper la musique de quelqu’un d’autre lorsque vous lancez un titre.",
    icon: "fa-warning"
},
{
    text: "Synchronisez votre compte YouTube pour récupérer toutes vos playlists, même privées.",
    icon: "fa-youtube fa-brands"
},
{
    text: "Vous devez être dans un salon vocal pour connecter le bot.",
    icon: "fa-headset"
},
{
    text: "Ajoutez vos titres préférés à une playlist personnelle pour les retrouver facilement.",
    icon: "fa-heart"
},
{
    text: "Recherchez un morceau directement en tapant un mot-clé dans la barre de recherche.",
    icon: "fa-keyboard"
},
{
    text: "Activez le mode 'shuffle' pour varier les plaisirs et découvrir de nouveaux titres.",
    icon: "fa-shuffle"
},
{
    text: "Un bug, un souci ou une idée ? Rendez-vous dans les paramètres pour envoyer un rapport.",
    icon: "fa-bug"
},
{
    text: "Votre playlist déchire ? Partagez-la avec vos amis !",
    icon: "fa-share"
}



]);

// Get 3 random advice
const randomAdvice = ref([]);

const getRandomAdvice = () => {
    const shuffled = adviceList.value.sort(() => 0.5 - Math.random());
    randomAdvice.value = shuffled.slice(0, 5);
};

onMounted(() => {
    getRandomAdvice();
});


</script>
<style scoped>

.advice {
    display: flex;
    flex-direction: column;
    flex: 1;
    
}
.advice-list {
    display: flex;
    flex: 1;
    flex-direction: column;
    overflow-y: auto;
    justify-content: space-around;
    gap: 10px;
}
h2 {
    font-size: 1.7em;
}
</style>