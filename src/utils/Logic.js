import Events from "@/utils/Events";
import { IORequest, IOListener } from "@/utils/IORequest";
import { useGlobalStore } from "@/stores/globalStore";
import { useUserStore } from "@/stores/userStore";

export function loadLogic() {
    const globalStore = useGlobalStore();

    Events.on("playlist:delete", (playlist) => {
    IORequest("/PLAYLISTS/DELETE", () => {
        Events.emit("VIEW_RESET")
        Events.emit("playlistComponent:update")
        refreshPlaylist()
    }, playlist.playlistId);
    });

    Events.on("video:add", (video) => {
        IORequest("/PLAYLISTS/ADD_SONG", (response) => {
            if(response) {
                refreshPlaylist()
                openPlaylist(response);
            } else {
                console.error("Failed to add video");
            }
        }, { id: video.playlistId, song: video.video });
    });

    Events.on("playlist:refresh", (playlist) => {
    IORequest("/PLAYLISTS/REFRESH", async (data) => {
        Events.emit("playlist:hasRefresh");
        refreshPlaylist()
        if(!data) return
        await openPlaylist(data, true);
    }, playlist.playlistId)
    })

    Events.on("playlist:rename", (data) => {
        IORequest("/PLAYLISTS/RENAME", async (response) => {
            if(response) {
                refreshPlaylist()
                openPlaylist(response);
            } else {
                console.error("Failed to rename playlist");
            }
        }, { id: data.id, newName: data.newName });
    });

    Events.on("video:delete", (video) => {
        if(!globalStore.actualPlaylistId) return;
        IORequest("/PLAYLISTS/REMOVE_SONG", (response) => {
            if(response) {
                refreshPlaylist()
                openPlaylist(response);
            } else {
                console.error("Failed to delete video");
            }
        }, { id: globalStore.actualPlaylistId, songId: video.video.id });
    });

    Events.on("view:change", (component) => {
        if(component.__name === "PlaylistView") return;
        if(component.__name === "LoadingView") return;
        globalStore.actualPlaylistId = null;
    });

    Events.on("playlist:open", openPlaylist);
    Events.on("logic:init", refreshPlaylist);

}

export function refreshPlaylist() {
    const userStore = useUserStore();
    IORequest("/PLAYLISTS/LIST", (data) => {
        userStore.playlists = data;
        Events.emit("playlist:init", data);
    })
}

export function openPlaylist(playlist, hasBeenActualized) {
    const globalStore = useGlobalStore();
    Events.emit("VIEW_PLAYLIST", {playlist, hasBeenActualized});
    globalStore.actualPlaylistId = playlist.playlistId;
    console.log("Opening playlist:", playlist.title, "with ID:", playlist.playlistId);
}

export function updateChannel() {
  const globalStore = useGlobalStore();
  globalStore.currentChannel = null;
  IORequest("/CHANNEL", (data) => {
    if(data) {
        console.log(globalStore.actualServer)
        console.log(data.guildId)
      if(data.guildId === globalStore.actualServer.id) {
        globalStore.currentChannel = data;
      }
      if(globalStore.currentChannel.id === globalStore.actualServer.id) {
        globalStore.currentChannel = null;
      } 
    } else {
      globalStore.currentChannel = null;
    }
  })
}