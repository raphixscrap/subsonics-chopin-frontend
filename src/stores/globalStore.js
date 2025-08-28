import { defineStore } from "pinia";
import { ref, watch } from 'vue';

export const useGlobalStore = defineStore('global', () => {
    const isLoading = ref(true);
    const lastRoute = ref(null);
    const lastGuild = ref(localStorage.getItem("lastGuild") || null);
    const isViewShowing = ref(false);
    const actualServer = ref(null);
    const theme = ref(localStorage.getItem("theme") || "system");  
    const actualPlaylistId = ref(null);
    const currentChannel = ref(null);
    if(theme.value === "system") {
        const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
        theme.value = systemTheme;
    }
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

    function setTheme(newTheme) {
        console.log("Setting theme to", newTheme);
        localStorage.setItem("theme", newTheme);
        theme.value = newTheme;
        if(theme.value === "system") {
            const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
            theme.value = systemTheme;
        }
        document.documentElement.setAttribute("data-theme", theme.value);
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
        setLastGuild,
        setTheme,
        isViewShowing,
        actualPlaylistId,
        actualServer,
        currentChannel
    };
})