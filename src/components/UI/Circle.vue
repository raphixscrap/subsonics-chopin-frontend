<template>
    <div><slot></slot></div>

</template>
<style scoped>
    div {
       border-radius: 100%;
       background-color: var(--secondary);
       width: 50px;
       height: 50px;
       display: flex;
       align-items: center;
       justify-content: center;
    }

</style>