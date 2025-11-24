<script setup>
import { ref, onMounted, onUnmounted } from "vue";

import GallerySection from "@/features/gallerySection/components/GallerySection.vue";
import HeroSection from "@/features/heroSection/components/HeroSection.vue";
import IntroSection from "@/features/introSection/components/IntroSection.vue";
import SagaSection from "@/features/sagaSection/SagaSection.vue";
import Footer from "@/widgets/Footer.vue";
import Header from "@/widgets/Header.vue";


const scrollProgress = ref(0);

const handleScroll = () => {
  const totalScroll =
      document.documentElement.scrollHeight - window.innerHeight;
  const currentScroll = window.scrollY;
  scrollProgress.value = currentScroll / totalScroll;
};

onMounted(() => {
  window.addEventListener("scroll", handleScroll);
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>

<template>
  <div class="bg-black text-white">
    <div class="fixed top-0 left-0 w-full h-0.5 bg-gray-900 z-50">
      <div
        class="h-full bg-yellow-400 transition-all duration-100"
        :style="{ width: scrollProgress * 100 + '%' }"
      />
    </div>

    <Header />
    <HeroSection />
    <IntroSection />
    <GallerySection />
    <SagaSection />

    <!--    <UniverseSection />-->
    <!--    <ExperienceSection />-->
    <Footer />
  </div>
</template>
