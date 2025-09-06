<template>
    <section class="changelog">
    <Welcome/>
    <h2 class="changelog-title">📝 Changelog</h2>
    <div v-if="changelog" class="changelog-overflow">
        <div class="changelog-container" v-html="changelog" ></div>
    </div>
    <div class="textSecond" v-else-if="!error"><Icon icon="fa-spinner fa-solid" spin-pulse/> Chargement en cours</div>
    <Error v-if="error">{{ error }}</Error>
  </section>
</template>
<script setup>
import { ref, onMounted, shallowRef } from 'vue';
import { IORequest } from '@/utils/IORequest';
import Events from '@/utils/Events';
import Error from '@/components/UI/Error.vue';
import Welcome from './Welcome.vue';
const changelog = shallowRef(null);
const error = ref(null);

onMounted(() => {
    loadChangelog();
});

function loadChangelog() {
    Events.emit("CHANGELOG_LOADING");
    IORequest("/CHANGELOG", (data) => {
        if(data) {
            data = data.replaceAll("[FRONTEND]", "<span class='tags frontend-tag'>Client</span>");
            data = data.replaceAll("[BACKEND]", "<span class='tags backend-tag'>Serveur</span>");
            data = data.replaceAll("[DISCORD]", "<span class='tags discord-tag'>Discord</span>");
            data = data.replaceAll("[PLAYER]", "<span class='tags player-tag'>Player</span>");
            data = data.replaceAll("[AUTRE]", "<span class='tags other-tag'>Autre</span>");
            data = data.replaceAll("[FIX]", "<span class='tags bug-tag'>Fix</span>");
            data = data.replaceAll("[AJOUT]", "<span class='tags add-tag'>Ajout</span>");
            data = data.replaceAll("/*", "<span class='changelog-rounded'>");
            data = data.replaceAll("*/", "</span>");
            data = data.replaceAll("*-", "<span class='changelog-date-rounded'>");
            data = data.replaceAll("-*", "</span>");
            data = data.replaceAll("*_", "<span class='underline'>");
            data = data.replaceAll("_*", "</span>");
            data = data.replaceAll('/#', "<span class='changelog-tags'>");
            data = data.replaceAll('#/', "</span>");

            changelog.value = data;
        } else {
            error.value = "Aucun changelog trouvé";
        }
         Events.emit("CHANGELOG_LOADED");
    });
}
</script>
<style> 

.changelog-title {
    font-size: 1.7em;
    font-weight: bold;
}

.changelog-version {
    background-color: var(--tertiary);
    padding: 10px;
    border-radius: 10px;
    width: 100%;
    max-width: 100%;
    box-sizing: border-box;
    word-break: break-word;
    overflow-wrap: anywhere;
}

.changelog-version h2 {
    margin: 0 0 10px 0;
}

/* .changelog-version h2::before {
    content: '🕐 ';
} */


.changelog-version ul {
    border-radius: 10px;
    color: var(--text-secondary);
    max-width: 100%;
    font-size: 0.8em;
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding-left: 20px;
}

.changelog-version ul li {
    display: flex;
    align-items: center;
    gap: 5px;
}

.changelog-version ul li::before {
    content: '';
    width: 6px;
    height: 6px;
    border-radius: 100%;
    background-color: var(--text-secondary);
    font-size: 0.8em;
}

.changelog-container {
    display: flex;
    flex-direction: column;
    gap: 15px;
    overflow-y: auto;
    position: absolute;
    flex: 1;
    width: 100%;
}

.changelog {
    flex: 1;
    display: flex;
    flex-direction: column;
    overflow-y: auto;
}

.changelog-overflow {
    overflow-y: auto;
    position: relative;
    max-height: 100%;
    flex: 1;
  
}

.tags {
    border-radius: 15px;
    padding: 2px 6px;
    color: var(--text);
    white-space: nowrap; /* Prevent line breaks */
    background-color: var(--secondary);
}

/* Make a circle before */
.tags::before {
    content: '#';
    display: inline-block;
    font-size: 15px;
    border-radius: 50%;
    margin-right: 4px;
}

.backend-tag {
    border: 1px solid rgb(255, 0, 221);
}
/* Make a circle before */
.backend-tag::before {
    color: rgb(255, 0, 221);
}

.frontend-tag {
    border: 1px solid rgb(29, 191, 255);
}

.frontend-tag::before {
    color: rgb(29, 191, 255);
}

.other-tag {
    border: 1px solid rgb(255, 29, 116);
}

.other-tag::before {
    color: rgb(255, 29, 116);
}

.discord-tag {
    border: 1px solid rgb(88, 101, 242);
}

.discord-tag::before {
     color: rgb(88, 101, 242);
}

.player-tag {
    border: 1px solid var(--text-warning);
}
.player-tag::before {
    color: var(--text-warning);
}

.bug-tag {
    border: 1px solid var(--text-error);
}
.bug-tag::before {
    color: var(--text-error);
}

.add-tag {
    border: 1px solid var(--text-success);
}
.add-tag::before {
    color: var(--text-success);
}

/* .changelog-date::before {
    content: '📆 ';
} */

.underline {
    text-decoration: underline;
}

.changelog-actual h2 {
    font-size: 1.4em;
}

/* .changelog-actual h2::before {
    content: '✨ ';
} */

.changelog-date-rounded {
    border-radius: 5px;
    background-color: var(--secondary);
    font-family: "Courier", sans-serif;
    text-decoration: none;
    padding: 2px 7px;
}

.changelog-rounded {
    border-radius: 10px;
    background-color: var(--secondary);
    padding: 2px 7px;
    border-radius: 15px;
    border: 1px solid var(--text-secondary);
    white-space: nowrap; /* Prevent line breaks */
}

.changelog-overflow {
  position: relative;
}


    .changelog-container ul {
     
        display: flex;
        flex-direction: column;
        gap: 10px;
    }

    .changelog-tags {
    display: flex;
    flex-direction: row;
    gap: 5px;
    background-color: var(--quaternary);
    padding: 5px;
    border-radius: 10px;
   }

@media screen and (max-width: 768px),
       screen and (max-height: 607px) {
    
        .changelog-container ul {
             padding: 0;
        }



    .changelog-version ul li::before {
        display: none;
    }
    
    .welcome-container {
        flex-direction: column;
        align-items: center;
        gap: 10px;
        width: 100%;
    }

    .welcome-actions {
        flex-direction: column;
        width: 100%;
    }

    .changelog-tags {
         flex-direction: column;
    }

 
}

</style>
