import { defineStore } from "pinia";
import { ref, watch } from "vue";

export const useLoginStore = defineStore('login',() =>{    
    const session = ref(localStorage.getItem("session"));
    const token = ref(localStorage.getItem("token"));

    watch(session, (newValue) => {
    if (newValue) {
      localStorage.setItem('session', newValue)
    } else {
      localStorage.removeItem('session')
    }
    })

    watch(token, (newValue) => {
        if (newValue) {
        localStorage.setItem('token', newValue)
        } else {
        localStorage.removeItem('token')
        }
    })

        function setSession(newSession) {
            console.log("Setting new session");
            session.value = newSession;
            localStorage.setItem("session", newSession);
        }

        function clearSession() {
            console.log("Clearing session");
            session.value = null;
            localStorage.removeItem("session");
        }

        function setToken(newToken) {
            console.log("Setting new token");
            token.value = newToken;
            localStorage.setItem("token", newToken);
           
        }
        function clear() {
            localStorage.removeItem("session");
            localStorage.removeItem("token");
            session.value = null;
            token.value = null;
        }

    return {
        session,
        token,
        setSession,
        setToken,
        clear,
        clearSession
    }
    
})