<script setup>
import { Motion } from "@motionone/vue";
import { Twitter, Youtube, Instagram } from "lucide-vue-next";
</script>

<template>
  <footer class="relative bg-black border-t border-gray-900 py-20 px-4">
    <div class="max-w-7xl mx-auto">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-16 mb-16">
        <div>
          <div class="text-2xl tracking-[0.3em] text-yellow-400 mb-6">
            STAR WARS
          </div>
          <p class="text-gray-500 leading-relaxed">
            Experience the legendary saga that has captivated generations across the galaxy.
          </p>
        </div>

        <div>
          <h3 class="text-yellow-400 tracking-widest mb-6">
            QUICK LINKS
          </h3>
          <ul class="space-y-3">
            <li
              v-for="link in ['Films','Series','Characters','Planets','Timeline','Community']"
              :key="link"
            >
              <a
                href="#"
                class="text-gray-500 hover:text-yellow-400 transition-colors tracking-wide"
              >
                {{ link }}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 class="text-yellow-400 tracking-widest mb-6">
            FOLLOW US
          </h3>
          <div class="flex gap-4">
            <a
              class="w-12 h-12 border border-gray-800 flex items-center justify-center
             hover:border-yellow-400 hover:text-yellow-400 transition-colors"
            >
              <Twitter class="w-5 h-5" />
            </a>
            <a
              class="w-12 h-12 border border-gray-800 flex items-center justify-center
             hover:border-yellow-400 hover:text-yellow-400 transition-colors"
            >
              <Youtube class="w-5 h-5" />
            </a>
            <a
              class="w-12 h-12 border border-gray-800 flex items-center justify-center
             hover:border-yellow-400 hover:text-yellow-400 transition-colors"
            >
              <Instagram class="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      <div class="border-t border-gray-900 pt-8">
        <Motion
          class="flex flex-col md:flex-row justify-between items-center gap-4"
          :initial="{ opacity: 0 }"
          :while-in-view="{ opacity: 1 }"
          :viewport="{ once: true }"
          :transition="{ duration: 1 }"
        >
          <p class="text-gray-600 tracking-wide">
            © 2025 Star Wars Experience. A fan tribute.
          </p>
          <p class="text-gray-600 italic">
            May the Force be with you.
          </p>
        </Motion>
      </div>
    </div>
  </footer>
</template>
