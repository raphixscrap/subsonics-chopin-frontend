<script setup>
import ReturnHomeButton from '@/components/Actions/ReturnHomeButton.vue';
import DefaultSplash from '@/components/Layout/DefaultSplash.vue';
import Box from '@/components/UI/Box.vue';
import Button from '@/components/UI/Button.vue';
</script>

<template>
    <DefaultSplash>
        <ReturnHomeButton/>
        <h1>Conditions d'utilisation</h1>
        <Box no-shadow level="second" padding="closed">
            <div class="terms-content">
                <p>En utilisant ce site, vous consentez à l'utilisation de vos données fournis par Discord <Icon icon="fa-solid fa-copyright"/> afin d'assurer le bon fonctionnement de la plateforme. Vous avez la possibilité de demander la suppression de vos données à tout moment en contactant Raphix (raphixscrap). Tout acte intentionnel de dégradation du bot entraînera un bannissement du site.</p>
                <p>Ce bot est destiné à un usage privé exclusivement et n'est pas conçu pour être utilisé par le grand public.</p>
                <p>Toutes les musiques disponibles sur ce site sont hébergées sur les plateformes suivantes : Youtube, Soundcloud, Spotify.</p>
                <p>En utilisant Subsonics, vous bénéficiez du droit d'accès au service et de l'écoute du contenu. Cependant, veuillez noter que Raphix n'est pas tenu de fournir la provenance ni l'autorisation d'exploitation des musiques par les ayants droits. Il vous incombe donc d'obtenir les autorisations nécessaires des ayants droits pour écouter le contenu.</p>
                <p>En utilisant Subsonics, vous acceptez de ne pas utiliser le bot pour diffuser des contenus illégaux, violents, haineux, discriminatoires, ou à caractère sexuel.</p>
                <p>En utilisant Subsonics, vous acceptez de ne pas utiliser le bot pour diffuser des contenus à caractère politique, religieux, incitant à la haine, publicitaire ou pornographique.</p>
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
</style>