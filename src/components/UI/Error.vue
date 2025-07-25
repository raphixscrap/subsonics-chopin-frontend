<template>
    <div>
     <Icon icon="fa-solid fa-circle-exclamation"></Icon>
     <div class="error-message">
        <slot></slot>
     </div>
   
    </div>
  
</template>
<style scoped>

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

    div {
        display: flex;
        align-items: center;
        gap: 10px;
        color: var(--text-error);
        animation: fadeIn 0.5s ease-in-out;
    }

    .error-message {
        display: flex;
        text-align: justify;
    }
</style>