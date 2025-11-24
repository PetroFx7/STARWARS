<script setup>
import { Motion } from "@motionone/vue";

import WorldSlide from "./WorldSlide.vue";

const images = [
  {
    src: "https://images.unsplash.com/photo-1669024513552-56127b2d0d85?w=1080",
    title: "Desert Worlds",
    direction: "left",
  },
  {
    src: "https://images.unsplash.com/photo-1624556663050-0c70a5d3ccdb?w=1080",
    title: "Ice Planets",
    direction: "right",
  },
  {
    src: "https://images.unsplash.com/photo-1640865651855-68079e656075?w=1080",
    title: "Forest Moons",
    direction: "left",
  },
  {
    src: "https://images.unsplash.com/photo-1695298233687-95a9ed6ce3c1?w=1080",
    title: "Mountain Ranges",
    direction: "right",
  },
  {
    src: "https://images.unsplash.com/photo-1635102639806-6e5bf69aeed1?w=1080",
    title: "City Worlds",
    direction: "left",
  },
];
</script>

<template>
  <section
    id="universe"
    class="relative py-32 overflow-hidden bg-black"
  >
    <div class="max-w-7xl mx-auto px-4 mb-20">
      <Motion
        :initial="{ opacity: 0, y: 30 }"
        :animate="{ opacity: 1, y: 0 }"
        :transition="{ duration: 0.8 }"
      >
        <div class="text-yellow-400 tracking-[0.3em] mb-4">
          EXPLORE
        </div>
        <h2 class="text-4xl md:text-6xl mb-6">
          Diverse Worlds
        </h2>
      </Motion>
    </div>

    <div class="space-y-0">
      <WorldSlide
        v-for="(image, index) in images"
        :key="index"
        :image="image"
        :index="index"
      />
    </div>
  </section>
</template>


