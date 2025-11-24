<script setup>
import { Motion } from "@motionone/vue";
import { ref, onMounted, onUnmounted, computed } from "vue";

const props = defineProps({
  image: Object,
  index: Number,
});

const slideRef = ref(null);
const scrollProgress = ref(0);

const updateScroll = () => {
  if (!slideRef.value) return;
  const rect = slideRef.value.getBoundingClientRect();

  const startOffset = window.innerHeight * 0.8;
  const endOffset = 0;
  let progress = (startOffset - rect.top) / (startOffset - endOffset);
  scrollProgress.value = Math.min(Math.max(progress, 0), 1);
};

onMounted(() => {
  window.addEventListener("scroll", updateScroll);
  window.addEventListener("resize", updateScroll);
  updateScroll();
});

onUnmounted(() => {
  window.removeEventListener("scroll", updateScroll);
  window.removeEventListener("resize", updateScroll);
});

const isLeft = computed(() => props.image.direction === "left");

const parallaxTransform = computed(() => {
  const moveX = isLeft.value ? -200 + scrollProgress.value * 200 : 200 - scrollProgress.value * 200;
  const moveY = scrollProgress.value * 50;
  return `translate(${moveX}px, ${moveY}px)`;
});

</script>

<template>
  <div
    ref="slideRef"
    class="relative h-screen flex items-center overflow-hidden"
  >
    <Motion
      :style="{ transform: parallaxTransform }"
      class="w-full grid grid-cols-1 md:grid-cols-2 items-center gap-0"
      :class="!isLeft ? 'md:grid-flow-dense' : ''"
    >
      <div :class="`relative h-[50vh] md:h-[70vh] ${!isLeft ? 'md:col-start-2' : ''}`">
        <img
          :src="props.image.src"
          :alt="props.image.title"
          class="w-full h-full object-cover"
        >
        <div
          class="absolute inset-0
         from-black via-transparent to-black opacity-50"
        />
      </div>

      <div :class="`px-8 md:px-16 py-12 ${!isLeft ? 'md:col-start-1' : ''}`">
        <Motion :style="{ transform: parallaxTransform }">
          <div class="text-yellow-400 text-8xl md:text-9xl mb-4 opacity-20">
            0{{ props.index + 1 }}
          </div>
          <h3 class="text-4xl md:text-5xl mb-6">
            {{ props.image.title }}
          </h3>
          <div class="w-24 h-1 bg-yellow-400 mb-6" />
          <p class="text-gray-400 text-lg max-w-md">
            Experience the unique environments that define the Star Wars universe,
            from barren deserts to frozen wastelands.
          </p>
        </Motion>
      </div>
    </Motion>
  </div>
</template>
