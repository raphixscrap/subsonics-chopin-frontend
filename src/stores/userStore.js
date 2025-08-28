import { defineStore } from 'pinia';
import { ref, watch } from 'vue';

export const useUserStore = defineStore('user', () => {
    const userInfo = ref(null);
    const playlists = ref(null);

    watch(userInfo, (newValue) => {
        if (newValue) {
            localStorage.setItem('userInfo', JSON.stringify(newValue));
        } else {
            localStorage.removeItem('userInfo');
        }
    });

    function setUserInfo(newUserInfo) {
        console.log("Setting new user info");
        userInfo.value = newUserInfo;
    }

    function clearUserInfo() {
        console.log("Clearing user info");
        userInfo.value = null;
    }

    return {
        userInfo,
        playlists,
        setUserInfo,
        clearUserInfo,
    };
})
