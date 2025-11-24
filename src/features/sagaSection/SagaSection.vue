<script setup lang="ts">
import { ref, onMounted, computed } from "vue";

import { fetchAllFilms, Film } from "./composables/api/films";

import FilmModal from "@/features/sagaSection/FilmModal.vue";
import TrilogyCard from "@/features/sagaSection/TrilogyCard.vue";

const filmsData = ref<Record<string, Film>>({});
const selectedFilm = ref<Film | null>(null);
const isModalOpen = ref(false);
const loading = ref(false);
const error = ref<string | null>(null);

const trilogies = computed(() => [
  {
    title: "Original Trilogy",
    episodes: [4, 5, 6].map(id => ({
      id,
      title: filmsData.value[id]?.title || "Loading...",
    })),
  },
  {
    title: "Prequel Trilogy",
    episodes: [1, 2, 3].map(id => ({
      id,
      title: filmsData.value[id]?.title || "Loading...",
    })),
  },
]);



const handleFilmClick = (episodeId: number) => {
  const film = filmsData.value[String(episodeId)];

  if (!film) {
    console.warn("Фільм ще не завантажений:", episodeId);
    return;
  }

  selectedFilm.value = film;
  isModalOpen.value = true;
};


const loadFilms = async () => {
  loading.value = true;
  try {
    const films = await fetchAllFilms();

    films.forEach(film => {
      filmsData.value[film.episode_id] = film;
    });

  } catch (err: any) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
};


onMounted(loadFilms);
</script>


<template>
  <section
    id="saga"
    class="relative py-32 px-4 bg-black"
  >
    <div class="relative z-10 max-w-7xl mx-auto mb-20">
      <div class="text-yellow-400 tracking-[0.3em] mb-4">
        THE SAGA
      </div>
      <h2 class="text-4xl md:text-6xl mb-6">
        Nine Episodes.<br>One Epic Story.
      </h2>
    </div>

    <div class="space-y-0">
      <TrilogyCard
        v-for="(trilogy, index) in trilogies"
        :key="trilogy.title"
        :trilogy="trilogy"
        :index="index"
        @film-click="handleFilmClick"
      />
    </div>

    <FilmModal
      :film="selectedFilm"
      :is-open="isModalOpen"
      @close="isModalOpen = false"
    />
  </section>
</template>
