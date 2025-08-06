<template>
    <div ref="contextMenu" class="contextmenu">
        <slot></slot>
    </div>
</template>
<script setup>
import { onMounted, ref } from 'vue';
import useMouse from '@/utils/Mouse';

const contextMenu = ref(null);
const mouse = useMouse();

onMounted(() => {

    contextMenu.value.addEventListener('rightclick', (e) => {
        e.preventDefault(); // Prevent default context menu
    });

    contextMenu.value.addEventListener('click', () => {
        contextMenu.value.style.display = 'none'; // Hide context menu on click
    });

    contextMenu.value.addEventListener('mouseleave', () => {
        contextMenu.value.style.display = 'none'; // Hide context menu on mouse leave
    });

});

 function show() {
  const menu = contextMenu.value
  const { x, y } = mouse.value

  // Affiche temporairement pour mesurer
  menu.style.display = 'flex'
  menu.style.left = '0px'
  menu.style.top = '0px'

  // Force le DOM à calculer les dimensions
  const menuRect = menu.getBoundingClientRect()
  const windowWidth = window.innerWidth
  const windowHeight = window.innerHeight

  let left = x
  let top = y 

  // Ajuste si dépasse à droite
  if (x + menuRect.width > windowWidth) {
    left = windowWidth - menuRect.width
  } else {
    left = x - 5
  }

  // Ajuste si dépasse en bas
  if (y + menuRect.height > windowHeight) {
    top = windowHeight - menuRect.height
  } else {
    top = y - 5
  }

  // Applique la position corrigée
  menu.style.left = `${Math.max(left, 0)}px`
  menu.style.top = `${Math.max(top, 0)}px`
}

defineExpose({
    show
})

</script>
<style scoped> 
    .contextmenu {
        position: fixed;
        display: none;
        flex-direction: column;
        gap: 0px;
        z-index: 1000;
        border-radius: 10px;
    }

    :deep(div) {
        background-color: var(--primary);
        opacity: 0.9;
        width: 100%;
        gap: 10px;;
        display: flex;
        align-items: center;
        justify-content: start;
        padding: 0 7px;
        font-size: 12px;
        transition: all 0.2s ease-in-out;
    }

    :deep(div:first-child) {
        border-radius: 5px 5px 0px 0px;
    }

    :deep(div:last-child) {
        border-radius: 0px 0px 5px 5px;
    }

    :deep(div:only-child) {
        border-radius: 5px;
    }

    :deep(div:hover) {
        background-color: var(--primary-hover);
        color: var(--text-inverse);
        cursor: pointer;
    }



</style>