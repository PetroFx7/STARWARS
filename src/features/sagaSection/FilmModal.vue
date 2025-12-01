<script setup lang="ts">
import { X, Calendar, Clock, Star } from "lucide-vue-next";
import { ref, watch, defineProps, defineEmits } from "vue";

interface Film {
  title: string;
  episode_id : number;
  opening_crawl : string;
  director : string;
  release_date : string;
  image?: string;

}

const props = defineProps<{
  film: Film | null;
  isOpen: boolean;
}>();
const emit = defineEmits(["close"]);

const show = ref(props.isOpen);

watch(() => props.isOpen, (newVal) => {
  show.value = newVal;
});
</script>

<template>
  <transition name="fade">
    <div
      v-if="show && film"
      class="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        class="absolute inset-0 bg-black bg-opacity-90"
        @click="emit('close')"
      />

      <div
        class="relative z-10 max-w-4xl w-full max-h-[90vh]
       overflow-hidden bg-gradient-to-br from-gray-900 to-black border border-yellow-400 rounded-lg"
      >
        <button
          class="absolute top-6 right-6 w-10 h-10 flex items-center justify-center
           bg-black bg-opacity-50 hover:bg-opacity-70 border border-gray-700
            hover:border-yellow-400 rounded-full"
          @click="emit('close')"
        >
          <X class="w-5 h-5 text-gray-400 hover:text-yellow-400" />
        </button>

        <div class="overflow-y-auto max-h-[90vh]">
          <div class="relative h-64 md:h-96 overflow-hidden">
            <img
              :src="film.image"
              :alt="film.title"
              class="w-full h-full object-cover"
            >
            <div class="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
            <div class="absolute top-6 left-6 text-yellow-400 text-6xl md:text-8xl opacity-30">
              {{ film.title }}
            </div>
          </div>

          <div class="p-8 md:p-12">
            <div class="text-yellow-400 tracking-[0.3em] mb-4">
              EPISODE {{ film.episode_id }}
            </div>
            <h2 class="text-4xl md:text-5xl mb-8">
              {{ film.title }}
            </h2>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div class="flex items-center gap-3">
                <Calendar class="w-5 h-5 text-yellow-400" />
                <div>
                  <div class="text-gray-500 text-sm">
                    Release Year
                  </div>
                  <div class="text-white">
                    {{ film.release_date }}
                  </div>
                </div>
              </div>
              <div class="flex items-center gap-3">
                <Clock class="w-5 h-5 text-yellow-400" />
                <div>
                  <div class="text-gray-500 text-sm">
                    Runtime
                  </div>
                  <div class="text-white">
                    <!--                    {{ film.runtime }}-->
                  </div>
                </div>
              </div>
              <div class="flex items-center gap-3">
                <Star class="w-5 h-5 text-yellow-400" />
                <div>
                  <div class="text-gray-500 text-sm">
                    Rating
                  </div>
                  <div class="text-white">
                    <!--                    {{ film.rating }}-->
                  </div>
                </div>
              </div>
            </div>

            <div class="mb-8">
              <div class="text-gray-500 mb-2">
                Directed by
              </div>
              <div class="text-xl text-yellow-400">
                {{ film.director }}
              </div>
            </div>

            <div class="mb-8">
              <div class="text-gray-500 mb-4">
                Synopsis
              </div>
              <p class="text-gray-300 text-lg leading-relaxed">
                {{ film.opening_crawl }}
              </p>
            </div>

            <div class="flex flex-col sm:flex-row gap-4">
              <button
                class="px-8 py-4 bg-yellow-400 text-black tracking-wider
               hover:bg-yellow-300 transition-colors"
              >
                WATCH NOW
              </button>
              <button
                class="px-8 py-4 border-2 border-yellow-400 text-yellow-400
               tracking-wider hover:bg-yellow-400 hover:text-black transition-colors"
              >
                ADD TO WATCHLIST
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </transition>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
