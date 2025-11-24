<script setup lang="ts">
import { ref } from "vue";

import FilmModal from "@/features/sagaSection/FilmModal.vue";
import TrilogyCard from "@/features/sagaSection/TrilogyCard.vue";


interface Film {
  title: string;
  episode: number;
  year: string;
  director: string;
  runtime: string;
  rating: string;
  description: string;
  image: string;
}

const filmsData: Record<string, Film> = {
  "A New Hope": {
    title: "A New Hope",
    episode: 4,
    year: "1977",
    director: "George Lucas",
    runtime: "121 minutes",
    rating: "8.6/10",
    description: "Luke Skywalker joins forces with a Jedi Knight...",
    image: "https://images.unsplash.com/photo-1669024513552-56127b2d0d85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
  },
  "The Empire Strikes Back": {
    title: "The Empire Strikes Back",
    episode: 5,
    year: "1980",
    director: "Irvin Kershner",
    runtime: "124 minutes",
    rating: "8.7/10",
    description: "After the Rebels are brutally overpowered by the Empire...",
    image: "https://images.unsplash.com/photo-1624556663050-0c70a5d3ccdb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
  },
};

const trilogies = [
  {
    title: "Original Trilogy",
    period: "1977 - 1983",
    description: "The legendary journey that started it all...",
    episodes: ["A New Hope", "The Empire Strikes Back", "Return of the Jedi"],
  },
  {
    title: "Prequel Trilogy",
    period: "1999 - 2005",
    description: "Witness the fall of the Republic and the rise of the Empire...",
    episodes: ["The Phantom Menace", "Attack of the Clones", "Revenge of the Sith"],
  },
  {
    title: "Sequel Trilogy",
    period: "2015 - 2019",
    description: "A new generation rises to face the shadows of the past...",
    episodes: ["The Force Awakens", "The Last Jedi", "The Rise of Skywalker"],
  },
];

const selectedFilm = ref<Film | null>(null);
const isModalOpen = ref(false);

const handleFilmClick = (filmTitle: string) => {
  const film = filmsData[filmTitle];
  if (film) {
    selectedFilm.value = film;
    isModalOpen.value = true;
  }
};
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
