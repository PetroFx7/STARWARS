<script setup>
import { Motion } from "@motionone/vue";

import WorldSlide from "./WorldSlide.vue";

const images = [
  {
    src: "https://www.centax.ru/images/compendium/tatooine-artstation.jpg",
    title: "Desert Worlds",
    direction: "left",
  },
  {
    src: "https://cdn.shazoo.ru/3498_FO66RMsd7v_ca_20100521_hoth01_800x450.jpg",
    title: "Ice Planets",
    direction: "right",
  },
  {
    src: "https://lumiere-a.akamaihd.net/v1/images/databank_endor_01_169_68ba9bdc.jpeg?region=0%2C0%2C1560%2C878",
    title: "Forest Moons",
    direction: "left",
  },
  {
    src: "https://lumiere-a.akamaihd.net/v1/images/utapau-1-retina_43dae4af.jpeg?region=0%2C0%2C1200%2C511",
    title: "Mountain Ranges",
    direction: "right",
  },
  {
    src: "https://lumiere-a.akamaihd.net/v1/images/alderaan-main_f5b676cf.jpeg?region=0%2C40%2C1280%2C640",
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


