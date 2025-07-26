<template>
    <div class="listen-box">
        <Icon font-size="12px" class="listen-icon" icon="fa-solid fa-user" />
        <p><slot></slot></p>
    </div>
</template>
<style scoped>
    .listen-box {
        color: white;
        background-color: var(--main);
        padding: 4px 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 4px;
        gap: 5px;
    }
    
    p {
        margin: 0;
        width: 9px;
        height: 16px;
    }
</style>