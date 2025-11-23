<script setup>
import { Motion } from "@motionone/vue";
import { ref, onMounted, onUnmounted, computed } from "vue";

const stats = [
  { num: "9", label: "Episodes" },
  { num: "100+", label: "Characters" },
  { num: "∞", label: "Stories" },
];

const sectionRef = ref(null);

const scrollProgress = ref(0);

const leftX = computed(() => {
  const p = scrollProgress.value;
  if (p < 0.5) return `${-100 + p * 200}%`;
  return `${100 * (p - 0.5) * 2}%`;
});

const rightX = computed(() => {
  const p = scrollProgress.value;
  if (p < 0.5) return `${100 - p * 200}%`;
  return `${-100 * (p - 0.5) * 2}%`;
});

const opacity = computed(() => {
  const p = scrollProgress.value;
  if (p < 0.3) return p / 0.3;
  if (p > 0.7) return 1 - (p - 0.7) / 0.3;
  return 1;
});

const onScroll = () => {
  if (!sectionRef.value) return;
  const rect = sectionRef.value.getBoundingClientRect();
  const windowHeight = window.innerHeight;
  const totalScroll = windowHeight + rect.height;
  const scrolled = windowHeight - rect.top;
  scrollProgress.value = Math.min(Math.max(scrolled / totalScroll, 0), 1);
};

onMounted(() => window.addEventListener("scroll", onScroll));
onUnmounted(() => window.removeEventListener("scroll", onScroll));
</script>

<template>
  <section
    ref="sectionRef"
    class="relative min-h-screen flex items-center justify-center overflow-hidden"
  >
    <div class="absolute inset-0 bg-gradient-to-b from-black via-gray-950 to-black" />

    <Motion
      class="absolute left-0 top-0 bottom-0 w-1/2 bg-yellow-400"
      :style="{ transform: `translateX(${leftX})` }"
    />

    <Motion
      class="absolute right-0 top-0 bottom-0 w-1/2 bg-black border-l-4 border-yellow-400"
      :style="{ transform: `translateX(${rightX})` }"
    />

    <Motion
      class="relative z-10 max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-16"
      :style="{ opacity }"
    >
      <Motion class="flex flex-col justify-center">
        <div class="text-yellow-400 tracking-[0.3em] mb-6 text-sm">
          THE BEGINNING
        </div>
        <h2 class="text-5xl md:text-7xl mb-8">
          A Galaxy<br>
          Far, Far<br>
          Away
        </h2>
      </Motion>

      <Motion class="flex flex-col justify-center space-y-12">
        <p class="text-xl md:text-2xl text-gray-300 leading-relaxed mb-12">
          In an age where darkness threatens to consume all,
          heroes rise from the most unexpected places.
          Their courage will forge a legacy that echoes through the stars.
        </p>

        <div class="grid grid-cols-3 gap-8">
          <Motion
            v-for="(stat) in stats"
            :key="stat.label"
            class="flex flex-col items-center"
          >
            <div class="text-4xl text-yellow-400 mb-2">
              {{ stat.num }}
            </div>
            <div class="text-gray-500 tracking-wider text-sm">
              {{ stat.label }}
            </div>
          </Motion>
        </div>
      </Motion>
    </Motion>
  </section>
</template>
