<template>
  <button
    v-if="isVisible"
    class="back-top-button"
    type="button"
    aria-label="Scroll back to top"
    @click="scrollToTop"
  >
    ↑
  </button>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue';

const isVisible = ref(false);

const handleScroll = () => {
  isVisible.value = window.scrollY > 420;
};

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

onMounted(() => window.addEventListener('scroll', handleScroll, { passive: true }));
onUnmounted(() => window.removeEventListener('scroll', handleScroll));
</script>
