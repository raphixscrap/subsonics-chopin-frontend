<template>
    <Loader :interuption-message='interuptionMessage' v-if="globalStore.isLoading || interuptionMessage" />
    <slot v-else></slot>
</template>
<script setup>
import Loader from '@/utils/Loader.vue';
import { ref } from 'vue';
import { useLoginStore } from '@/stores/loginStore';
import { socket } from '@/socket.js';
import { useRouter } from 'vue-router';
import { IOListener, IORequest } from '@/utils/IORequest';
import { useUserStore } from '@/stores/userStore';
import { useGlobalStore } from '@/stores/globalStore';
import events from '@/utils/Events.js';
import Events from '@/utils/Events.js';

    const router = useRouter();
    const interuptionMessage = ref(null);
    const needReload = ref(true)

    const loginStore = useLoginStore();
    const userStore = useUserStore();
    const globalStore = useGlobalStore();

    loginStore.clearSession();
    socket.auth.sessionId = null;
    socket.auth.token = loginStore.token;

    if(!socket.connected) {
        socket.connect();
    }

    IOListener("/USER/READY", () => {
       IORequest("/USER/INFO", (data) => {
            interuptionMessage.value = null;
            userStore.setUserInfo(data);
            events.emit("UPDATE")
            console.log("User info received:", data);
            globalStore.setLoading(false);
        });
    });

    IOListener("/GUILD/UPDATE", () => {
        IORequest("/GUILD/LIST", (response) => {
            if(response) {
                userStore.userInfo.guilds = response;
                Events.emit("GUILD_LIST_UPDATE", response);
            }
        })
    })

    IOListener("AUTH_ERROR", (error) => {
        console.error("Authentication error:", error);
        loginStore.setToken(null);
        globalStore.setLoading(true)
        router.push("/login?error=" + encodeURIComponent("Erreur d'authentification : " + error));
        socket.removeAllListeners();
        needReload.value = false
    })

    socket.on("connect", () => {
        interuptionMessage.value = null;
        globalStore.actualPlaylistId = null;
        globalStore.setLoading(true);
    }); 

    socket.on("connect_error", (error) => {
        interuptionMessage.value = "Erreur de connexion au serveur : " + error.message;
         globalStore.actualPlaylistId = null;
        tryReconnect();
    });

    socket.on("error", () => {
        interuptionMessage.value = "Erreur de connexion au serveur, veuillez réessayer plus tard";
         globalStore.actualPlaylistId = null;
        tryReconnect();
    })

    socket.on("disconnect", () => {
        interuptionMessage.value = "Déconnecté du serveur";
         globalStore.actualPlaylistId = null;
        tryReconnect();
    })


    function tryReconnect() {
     
        if(socket.connected) {
            interuptionMessage.value = null;
            return;
        }
        const intervalId = setInterval(() => {
            console.log("Tentative de reconnexion au serveur...");
            if(!socket.connected || !needReload.value) {
                socket.auth.token = loginStore.token;
                socket.disconnect()
               // Avoid multiple connections attempts at the same time
                socket.connect();
            } else {
                console.log("Already connected, no need to reconnect.");
                clearInterval(intervalId);
            }
        }, 3000); // Essai de reconnexion après 5 secondes
    }
</script>r