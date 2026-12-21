<template>
  <header class="site-header">
    <nav class="nav-shell" aria-label="Main navigation">
      <a class="brand" href="#home" aria-label="Anette Babatio, home">
        <span class="brand-mark">&lt;/&gt;</span>
        <span>Anette<span class="brand-light">.dev</span></span>
      </a>

      <button
        class="menu-toggle"
        type="button"
        :aria-expanded="isMenuOpen"
        aria-controls="primary-navigation"
        :aria-label="isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'"
        @click="isMenuOpen = !isMenuOpen"
      >
        <span></span>
        <span></span>
      </button>

      <div id="primary-navigation" :class="['nav-links', { 'is-open': isMenuOpen }]">
        <a
          v-for="item in links"
          :key="item.id"
          :href="`#${item.id}`"
          @click="isMenuOpen = false"
        >{{ item.label }}</a>
        <a class="nav-cta" href="#contact" @click="isMenuOpen = false">
          Let’s talk <span aria-hidden="true">↗</span>
        </a>
      </div>
    </nav>
  </header>
</template>

<script setup>
import { ref } from 'vue';

const isMenuOpen = ref(false);
const links = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' }
];
</script>
