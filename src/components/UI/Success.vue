<template>
    <div>
     <Icon icon="fa-solid fa-check-circle"></Icon>
     <div class="success-message">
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
        color: var(--text-success);
        animation: fadeIn 0.5s ease-in-out;
    }

    .success-message {
        display: flex;
        text-align: justify;
    }
</style>