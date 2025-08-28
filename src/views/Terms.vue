<script setup>
import ReturnHomeButton from '@/components/Widget/ReturnHomeButton.vue';
import DefaultSplash from '@/components/UI/DefaultSplash.vue';
import Box from '@/components/UI/Box.vue';
import Button from '@/components/UI/Button.vue';
import { onMounted } from 'vue';

onMounted(() => {
    document.title = "Conditions d'utilisation - Subsonics";
});
</script>

<template>
    <DefaultSplash>
        <ReturnHomeButton/>
        <h1>Conditions d'utilisation</h1>
        <Box no-shadow level="second" padding="closed">
            <div class="terms-content">
                <p>En accédant à cette plateforme et en vous connectant via Discord <Icon icon="fa-solid fa-copyright"/>, vous acceptez automatiquement les présentes conditions d’utilisation ainsi que la <strong>politique de confidentialité</strong>.
                     Les données fournies par Discord sont utilisées uniquement pour assurer le bon fonctionnement du service. Vous pouvez à tout moment demander la suppression de vos données en contactant <strong>Raphix</strong> (<code>raphixscrap</code>) ou bien en allant dans les paramètres de votre compte en utilisant le petit engrenage à coté de votre photo de profil et en cliquant sur le boutton "Supprimer mon compte".</p>
                     <p>En vous connectant, vous acceptez que votre identifiant Discord (ID et @) soit gardé à jamais pour des raisons de sécurité (bannissement). Cependant toutes les playlists crées, votre historique de musique, les informations  seront supprimés.</p>
                      <p>Tout acte de sabotage, de tentative de perturbation ou de dégradation intentionnelle du bot entraînera un bannissement immédiat et définitif du site.</p> <p><strong>Subsonics est un outil privé</strong>, non destiné à une utilisation publique ou commerciale.</p>
                       <p>Les musiques disponibles via le service sont diffusées à partir des plateformes suivantes : <strong>YouTube</strong>, <strong>SoundCloud</strong> et <strong>Spotify</strong>. 
                        Subsonics ne stocke aucun fichier audio. Vous bénéficiez uniquement d’un droit d’accès au service et à l’écoute du contenu, mais <strong>Raphix</strong> ne fournit ni la provenance, ni les autorisations légales liées à l'exploitation des œuvres. Il vous revient d’obtenir les autorisations nécessaires auprès des ayants droit si nécessaire.</p>
                         <p>En utilisant Subsonics, vous vous engagez à ne pas diffuser de contenu :</p>
                          <ul> <li>illégal, violent, haineux, discriminatoire ou à caractère sexuel explicite,</li> 
                            <li>à caractère politique, religieux, publicitaire, incitant à la haine ou pornographique.</li> </ul>
                          <p>Toute infraction à ces règles pourra entraîner des sanctions immédiates, y compris l’exclusion définitive du service.</p>
            </div>
       
        </Box>
        <br>
        <router-link class="no-decoration" to="/">
            <Button><Icon icon="fa-solid fa-house"/> Revenir au concert</Button>
        </router-link>
        <!-- Add more content here as needed -->
    </DefaultSplash>
</template>
<style scoped>
    .terms-content {
        max-width: 800px;
        margin: 0 auto;
        padding-right: 10px;
        padding-left: 10px;
        font-size: 12px;
        line-height: 1.6;
        max-height: 35vh;
        overflow-y: auto;
        color: var(--text-secondary);
        text-align: justify;
    }

     h1 {
        font-size: 1.6em;
        margin-bottom: 10px;
        color: var(--text);
    }   
</style>