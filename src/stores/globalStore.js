import { defineStore } from "pinia";
import { ref, watch } from 'vue';

export const useGlobalStore = defineStore('global', () => {
    const isLoading = ref(true);
    const lastRoute = ref(null);
    const lastGuild = ref(localStorage.getItem("lastGuild") || null);
    const theme = ref(localStorage.getItem("theme") || "dark");  
    document.documentElement.setAttribute("data-theme", theme.value);  

    function setLoading(loading) {
        console.log("Setting loading state to", loading);
        isLoading.value = loading;
    }

    function setLastRoute(route) {
        console.log("Setting last route to", route);
        lastRoute.value = route;
    }

    function setLastGuild(guild) {
        console.log("Setting last guild to", guild);
        lastGuild.value = guild;
        localStorage.setItem("lastGuild", guild || null);
    }

    function toogleTheme() {
        theme.value = theme.value === "dark" ? "light" : "dark";
        localStorage.setItem("theme", theme.value);
        document.documentElement.setAttribute("data-theme", theme.value);
        console.log("Theme toggled to", theme.value);
    }

    return {
        isLoading,
        setLoading,
        lastRoute,
        setLastRoute,
        theme,
        toogleTheme,
        lastGuild,
        setLastGuild
    };
})