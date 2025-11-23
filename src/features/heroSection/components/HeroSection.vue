<script setup>
import { Motion } from "@motionone/vue";
import { ChevronDown } from "lucide-vue-next";
import { ref, onMounted, onUnmounted, computed } from "vue";

const container = ref(null);
const scrollY = ref(0);
const sectionTop = ref(0);
const sectionHeight = ref(0);

const updateScroll = () => {
  const rect = container.value.getBoundingClientRect();
  sectionTop.value = rect.top;
  sectionHeight.value = rect.height;

  const progress = Math.min(Math.max(-rect.top / rect.height, 0), 1);
  scrollY.value = progress;
};

onMounted(() => {
  updateScroll();
  window.addEventListener("scroll", updateScroll);
});

onUnmounted(() => {
  window.removeEventListener("scroll", updateScroll);
});

const parallaxY = computed(() => `${scrollY.value * 50}%`);

const opacity = computed(() => {
  if (scrollY.value < 0.7) return 1 - scrollY.value * 0.5;
  return Math.max(0, 1 - scrollY.value);
});
</script>

<template>
  <section
    ref="container"
    class="relative h-screen overflow-hidden"
  >
    <Motion
      class="absolute inset-0"
      :style="{ y: parallaxY }"
    >
      <img
        class="w-full h-full object-cover"
        src="https://images.unsplash.com/photo-1642635715703-0099c4fa1872"
      >
      <div class="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
    </Motion>

    <Motion
      class="relative z-10 h-full flex flex-col items-center justify-center px-4 text-center"
      :style="{ opacity: opacity }"
    >
      <Motion
        :initial="{ opacity: 0, y: 40 }"
        :animate="{ opacity: 1, y: 0 }"
        :transition="{ duration: 1, delay: 0.3 }"
        class="max-w-5xl"
      >
        <div class="text-7xl md:text-9xl tracking-[0.4em] text-yellow-400 mb-8">
          STAR<br>WARS
        </div>
        <div class="text-xl md:text-2xl text-gray-300 tracking-widest mb-4">
          AN EPIC SPACE SAGA
        </div>
        <div class="w-24 h-0.5 bg-yellow-400 mx-auto" />
      </Motion>
    </Motion>

    <Motion
      class="absolute bottom-12 left-1/2 -translate-x-1/2 z-10"
      :style="{ opacity: opacity }"
      :animate="{ y: [0, 10, 0] }"
      :transition="{ duration: 2, repeat: Infinity }"
    >
      <ChevronDown class="w-8 h-8 text-yellow-400" />
    </Motion>
  </section>
</template>
