import { createRouter, createWebHistory } from 'vue-router'
import PageError from './views/PageError.vue'
import Access from './utils/Access.vue'
import Login from './views/Login.vue'
import Privacy from './views/Privacy.vue'
import Terms from './views/Terms.vue'
import Redirect from './utils/Redirect.vue' 
import Servers from './views/Servers.vue'
import { socket } from "@/socket"
import { useLoginStore } from './stores/loginStore'
import { useGlobalStore } from './stores/globalStore'
import Interface from './views/Interface.vue'
import events from './utils/Events'

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {path: "/", component: Access, alias: "/home"},
        {path: "/login", component: Login},
        {path: "/privacy", component: Privacy},
        {path: "/terms", component: Terms},
        {path: "/redirect", component: Redirect},
        {path: "/servers", component: Servers},
        {path: "/servers/:guildId", component: Interface, props: true},
        {path: "/:pathMatch(.*)*", component: PageError, props: {message: "404 - Page inexistante"}},
    ]
})

router.beforeEach((to, from, next) => {
  socket.removeAllListeners()
  console.log("Removing all socket listeners before navigation")
  applyListeners()
  console.log(`Navigation de ${from.path} vers ${to.path}`)
  const loginStore = useLoginStore()
  const globalStore = useGlobalStore()
  console.log(from.matched)
  events.clear()
  console.log("Clearing events")
  if(from.matched.length == 0) {
    globalStore.setLastRoute(null)
  } else {
    globalStore.setLastRoute(from.path)
  }



  if (to.path === "/") {
    if (loginStore.token) {
      next() 
    } else {
      next("/login") 
    }
    return
  }

  if (to.path === "/servers") {
    if (loginStore.token) {
      next() 
    } else {
      next("/login") 
    }
    return
  }

  if (to.path === "/login" && localStorage.getItem("token")) {
    next("/") 
    return
  }

  if (to.path === "/redirect" && localStorage.getItem("token")) {
    next("/") 
    return
  }
  
  if (to.path === "/home") {
    next("/") 
    return
  }

  next() 
})

function applyListeners() {
  
socket.on("connect", () => {
    console.log(`Connexion au serveur Subsonics réussi - ID : ${socket.id}`);
});

socket.on("disconnect", () => {
    console.log("Déconnecté du serveur Subsonics");
});

socket.on("connect_error", (error) => {
    console.error("Erreur de connexion au serveur Subsonics :", error);
});

socket.on("error", (error) => {
    console.error("Erreur du serveur Subsonics :", error);
});

}

export default router