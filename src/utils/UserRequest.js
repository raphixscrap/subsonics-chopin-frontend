import { useLoginStore  } from "@/stores/loginStore";
import { IORequest } from "@/utils/IORequest";

export function signOut(router) {
    const loginStore = useLoginStore();

    IORequest("/USER/SIGNOUT", () => {
        loginStore.setToken(null);
        router.push("/login?message=" + encodeURIComponent("Vous avez été déconnecté"));
    })
}