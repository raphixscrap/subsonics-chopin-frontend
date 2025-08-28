<template>
  <div ref="container" class="marquee-container">
    <div ref="scroller" class="marquee-scroller" :style="scrollerStyle">
      <div ref="content" class="marquee-content">
        <slot></slot>
      </div>
      <div v-if="shouldScroll" class="marquee-content">
        <slot></slot>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, nextTick, watch } from "vue";

const props = defineProps({
  speed: { type: Number, default: 50 }, // px/s
  delay: { type: Number, default: 3000 }, // délai initial et pause entre chaque loop
});

const container = ref(null);
const content = ref(null);
const scroller = ref(null);
const distance = ref(0);
const shouldScroll = ref(false);
const scrollerStyle = ref({ transform: "translateX(0)" });

let resizeObserver = null;
let mutationObserver = null;
let animationTimeout = null;

watch(shouldScroll, (newValue) => {
  if (newValue) {
    startAnimation();
  } else {
    stopAnimation()
  }
});

function recalc() {
  if (!container.value || !content.value) return;

  const containerWidth = container.value.offsetWidth;
  const contentWidth = content.value.scrollWidth;

  if (contentWidth > containerWidth) {
    distance.value = contentWidth;
    shouldScroll.value = true;
    startAnimation();
  } else {
    shouldScroll.value = false;
    scrollerStyle.value.transform = "translateX(0)";
  }
}

function startAnimation() {
  if (!shouldScroll.value) return;
  const duration = distance.value / props.speed * 1000; // ms

  scrollerStyle.value.transition = "none";
  scrollerStyle.value.transform = "translateX(0)";

  // petite pause avant le début
  setTimeout(() => {
     if (!shouldScroll.value) return;
    scrollerStyle.value.transition = `transform ${duration}ms linear`;
    scrollerStyle.value.transform = `translateX(-${distance.value}px)`;

    // après la fin, rappeler la fonction avec pause de 5s
    animationTimeout = setTimeout(() => {
      startAnimation();
    }, duration + props.delay);
  }, props.delay);
}

function stopAnimation() {
  if (animationTimeout) {
    clearTimeout(animationTimeout);
    animationTimeout = null;
    recalc()
    scrollerStyle.value.transition = "none";
    scrollerStyle.value.transform = "translateX(0)";
  }
}

onMounted(() => {
    recalc();

    // observer taille
    resizeObserver = new ResizeObserver(() => recalc());
    resizeObserver.observe(container.value);
    resizeObserver.observe(content.value);

    // observer slot
    mutationObserver = new MutationObserver(() => {
      nextTick(() => recalc());
    });
    mutationObserver.observe(content.value, {
      childList: true,
      characterData: true,
      subtree: true,
    });
  });

onBeforeUnmount(() => {
  if (resizeObserver) resizeObserver.disconnect();
  if (mutationObserver) mutationObserver.disconnect();
  clearTimeout(animationTimeout);
});
</script>

<style scoped>
.marquee-container {
  overflow: hidden;
  position: relative;
  width: 100%;
}

.marquee-scroller {
  display: flex;
  flex-direction: row;
}

.marquee-content {
  flex-shrink: 0;
  padding-right: 2rem;
}
</style>
