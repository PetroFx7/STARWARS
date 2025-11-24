<script setup lang="ts">
import { Motion } from "@motionone/vue";

const props = defineProps({
  trilogy: Object,
  index: Number,
  title: String,
});


const isEven = props.index % 2 === 0;
</script>

<template>
  <div class="relative min-h-screen flex items-center overflow-hidden">
    <Motion
      class="absolute top-0 bottom-0 w-1/3 bg-yellow-400 opacity-5"
      :class="isEven ? 'left-0' : 'right-0'"
      :initial="{ x: isEven ? '-100%' : '100%' }"
      :in-view="{ x: '0%' }"
      :viewport="{ once: true }"
      :transition="{ duration: 0.8 }"
    />

    <div class="relative z-10 w-full px-4 md:px-16">
      <div
        class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
        :class="!isEven && 'lg:grid-flow-dense'"
      >
        <Motion
          :initial="{ opacity: 0, x: isEven ? -100 : 100 }"
          :in-view="{ opacity: 1, x: 0 }"
          :viewport="{ once: true }"
          :transition="{ duration: 0.8 }"
          :class="!isEven && 'lg:col-start-2'"
        >
          <div class="text-yellow-400 tracking-widest mb-4 text-sm">
            {{ trilogy.period }}
          </div>
          <h3 class="text-5xl md:text-7xl mb-8 leading-tight">
            {{ trilogy.title }}
          </h3>
          <p class="text-xl text-gray-400 leading-relaxed mb-12">
            {{ trilogy.description }}
          </p>

          <div class="space-y-4">
            <Motion
              v-for="(episode, i) in trilogy.episodes"
              :key="episode"
              :initial="{ opacity: 0, x: isEven ? -50 : 50 }"
              :in-view="{ opacity: 1, x: 0 }"
              :viewport="{ once: true }"
              :transition="{ duration: 0.5, delay: i * 0.1 }"
              class="group cursor-pointer"
              @click="$emit('film-click', episode.id)"
            >
              <div
                class="flex items-center gap-6 py-4 border-b border-gray-800
               group-hover:border-yellow-400 transition-colors"
              >
                <div class="text-yellow-400 text-3xl w-12">
                  {{ i + 1 }}
                </div>
                <div
                  class="text-gray-500 group-hover:text-yellow-400
                 transition-colors tracking-wider text-lg"
                >
                  {{ episode.title }}
                </div>
              </div>
            </Motion>
          </div>
        </Motion>

        <Motion
          :initial="{ opacity: 0, x: isEven ? 100 : -100 }"
          :in-view="{ opacity: 1, x: 0 }"
          :viewport="{ once: true }"
          :transition="{ duration: 0.8 }"
          :class="isEven ? 'lg:col-start-2' : 'lg:col-start-1'"
        >
          <div class="relative">
            <div
              class="aspect-square bg-gradient-to-br from-yellow-400
             to-yellow-600 opacity-20 absolute inset-0 rotate-6"
            />
            <div
              class="aspect-square bg-black border-2 border-yellow-400
             relative flex items-center justify-center"
            >
              <div class="text-9xl text-yellow-400 opacity-30">
                {{ index + 1 }}
              </div>
            </div>
          </div>
        </Motion>
      </div>
    </div>
  </div>
</template>
