<script setup>
import { Motion } from "@motionone/vue";
import { Menu, X } from "lucide-vue-next";
import { ref, onMounted, onUnmounted } from "vue";

const isScrolled = ref(false);
const isMenuOpen = ref(false);

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50;
};

onMounted(() => window.addEventListener("scroll", handleScroll));
onUnmounted(() => window.removeEventListener("scroll", handleScroll));

const links = ["Saga", "Universe", "Characters", "Planets", "Experience"];
</script>

<template>
  <nav
    :class="[
      'fixed top-0 left-0 right-0 z-40 transition-all duration-500',
      isScrolled
        ? 'bg-black bg-opacity-90 backdrop-blur-lg'
        : 'bg-transparent'
    ]"
  >
    <div class="max-w-7xl mx-auto px-4 py-6 flex items-center justify-between">
      <Motion
        class="text-2xl tracking-[0.3em] text-yellow-400"
        :initial="{ opacity: 0, x: -20 }"
        :animate="{ opacity: 1, x: 0 }"
        :transition="{ duration: 0.6 }"
      >
        STAR WARS
      </Motion>

      <div class="hidden md:flex items-center gap-8">
        <Motion
          v-for="(link, index) in links"
          :key="link"
          tag="a"
          :href="'#' + link.toLowerCase()"
          class="text-gray-400 hover:text-yellow-400 transition-colors tracking-wider"
          :initial="{ opacity: 0, y: -10 }"
          :animate="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.4, delay: index * 0.1 }"
        >
          {{ link }}
        </Motion>
      </div>

      <button
        class="md:hidden text-yellow-400"
        @click="isMenuOpen = !isMenuOpen"
      >
        <X
          v-if="isMenuOpen"
          class="w-6 h-6"
        />
        <Menu
          v-else
          class="w-6 h-6"
        />
      </button>
    </div>

    <Motion
      v-if="isMenuOpen"
      class="md:hidden bg-black bg-opacity-95 backdrop-blur-lg overflow-hidden"
      :initial="{ opacity: 0, height: 0 }"
      :animate="{ opacity: 1, height: 'auto' }"
      :exit="{ opacity: 0, height: 0 }"
      :transition="{ duration: 0.3 }"
    >
      <div class="px-4 py-6 space-y-4">
        <a
          v-for="link in links"
          :key="link"
          :href="'#' + link.toLowerCase()"
          class="block text-gray-400 hover:text-yellow-400 transition-colors tracking-wider py-2"
          @click="isMenuOpen = false"
        >
          {{ link }}
        </a>
      </div>
    </Motion>
  </nav>
</template>
