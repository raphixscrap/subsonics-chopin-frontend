<template>
    <div class="animation">
    <span></span>
    <span></span>
    <span></span>
    <span></span>
    <span></span>
  </div>
</template>
<style scoped>
/* Import Google font - Poppins */
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@200;300;400;500;600;700&display=swap');
.animation{
  height: 65px;
  display: flex;
  transform: rotate(180deg);
}
.animation span{
  width: 30px;
  margin: 0 2px;
  border-radius: 6px;
  animation: loader 3.5s infinite;
}
@keyframes loader{
  0%, 100%{
    height: 5px;
    background: var(--main);
  }
  25%{
    height: 65px;
    background: var(--main-hover);
  }
  50%{
    height: 30px;
    background: var(--main-active);
  }
  75%{
    height: 65px;
    background: var(--main-hover);
  }
}
.animation span:nth-child(5){
  animation-delay: .2s;
}
.animation span:nth-child(4){
  animation-delay: .4s;
}
.animation span:nth-child(3){
  animation-delay: .6s;
}
.animation span:nth-child(2){
  animation-delay: .8s;
}
.animation span:nth-child(1){
  animation-delay: 1s;
}
</style>