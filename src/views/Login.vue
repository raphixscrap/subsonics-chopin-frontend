<template>
    <DefaultSplash width="500px;" gap="30px">
        <h1>Votre ticket ?</h1>
        <p>Connexion par Discord (obligatoire)</p>
        <Button :disabled='!loginReady' @click="handleLogin()"><Icon v-if="loading" spin-pulse icon="fa-solid fa-spinner"/><img src="/discord-logo-white.png"></Button>
        <div v-if="error || errorServer || callbackError || message" class="error-container">
            <Error v-if="callbackError">{{ callbackError }}</Error>
            <Error v-if="error">{{ error }}</Error>
            <Error v-if="errorServer">{{ errorServer }}</Error>
            <Success v-if="message">{{ message }}</Success>
        </div>
        <div class="footer">
            <p class="secondtext"><router-link to="/terms">Conditions d'utilisation</router-link> </p>
            <p class="secondtext"><router-link to="/privacy">Confidentialité</router-link></p>
        </div>
        <p class="second">Session : {{ sessionId }}</p>
    </DefaultSplash>
</template>

<script setup>
import DefaultSplash from '@/components/UI/DefaultSplash.vue';
import Button from '@/components/UI/Button.vue';
import Error from '@/components/UI/Error.vue';
import Info from '@/components/UI/Info.vue';
import { useRoute, useRouter } from 'vue-router';
import { useLoginStore } from '@/stores/loginStore';
import { computed, ref, watch, onMounted } from 'vue';
import { socket } from '@/socket.js';
import { useGlobalStore } from '@/stores/globalStore';
import Success from '@/components/UI/Success.vue';


const loginStore = useLoginStore();
const globalStore = useGlobalStore();
const route = useRoute();
const router = useRouter();

const props = defineProps({
    callbackError: {
        type: String,
        default: undefined
    }
})

const callbackError = ref(undefined);
const message = ref(undefined);
const errorServer = ref(undefined);
const error = ref(undefined);
const serverError = ref(true);
const loading = ref(true);
const sessionId = computed(() => loginStore.session ? loginStore.session : "Aucune session active");
const loginReady = computed(() => loginStore.session && discordUrl.value && !serverError.value);
var discordUrl = ref(null);

if(socket.connected) {
    socket.disconnect()
} 
socket.connect();

if(props.callbackError) {
    callbackError.value = props.callbackError;  
}
if(route.query.error) {
    callbackError.value = route.query.error;
}

if(route.query.message) {
    message.value = route.query.message;
}

if(!globalStore.lastRoute) {
    callbackError.value = null;
    message.value = null;
    error.value = null;
    errorServer.value = null;
}

var errorSessionMsg = "Aucune session n'est active. Le serveur est-il en ligne ?"; 

watch(loginReady, (ready) => {
    if(ready) {
        loading.value = false;
    } else {
        loading.value = true;
    }
});

if(!loginStore.session) {
    error.value = errorSessionMsg;
}   
watch(() => loginStore.session, (session) => {
  error.value = !session ? errorSessionMsg: undefined;
});

    fetch("/information.json")
        .then(response => response.json())
        .then(data => {
             discordUrl.value = import.meta.env.DEV ? data.discord.development : data.discord.production;
   
        })
        .catch(e => {
            console.error("Error fetching Discord URL:", e);
            error.value = "Une erreur est survenue lors de la récupération de l'URL Discord.";
            loading.value = false;
        });


function handleLogin() {
     window.location.href = discordUrl.value;
}

socket.on("NEW_SESSION", (data) => {
    console.log("Nouvelle session reçue :", data);
    loginStore.setSession(data);
    socket.io.opts.reconnection = false;
    socket.disconnect();    

});

socket.on("connect", () => {
    serverError.value = false;
    if(loginStore.token) {
        window.location.href = discordUrl.value;
    }
    console.log("Login : Socket connected successfully");
}); 

socket.on("connect_error", (error) => {
    loading.value = false;
    errorServer.value = "Erreur de connexion au serveur. Veuillez réessayer plus tard.";
    error.value = "Erreur de connexion au serveur. Veuillez réessayer plus tard.";
    serverError.value = true;
    
}); 

onMounted(() => {
    document.title = "Connexion - Subsonics";
});


</script>
<style scoped>
img {
    width: 80%;
    height: 100%;
}

h1 {
    margin: 0 !important;
    font-size: 25px;

}

Button {
  width: 160px;;
}

p { 
    max-width: 100vh;
    margin: 0 !important;
}

.secondtext {
    font-size: 12px;
    color: var(--text-secondary);
    margin-top: 10px;
    text-align: justify;
}

.footer {
    display: flex;
    flex-direction: column;
    gap: 10px;
    text-align: center;
    align-items: center;
}

.error-container {
    display: flex;
    flex-direction: column;
    align-items: center;

    gap: 10px;
    width: 100%;
}   

.second {
    color: var(--text-secondary);
    font-size: 8px;
    margin-top: 10px;
    text-align: center;
    padding-right: 5px;
    padding-left: 5px;
    word-break: break-all;
}

</style>
