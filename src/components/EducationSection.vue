<template>
  <section id="education" class="section education-section">
    <div class="section-shell" v-reveal>
      <div class="education-card">
        <!-- <div class="education-icon" aria-hidden="true">BS CPE</div> -->
        <div class="education-copy">
          <p class="eyebrow"><span class="eyebrow-dot"></span> Education</p>
          <h2>Bachelor of Science in<span> Computer Engineering</span></h2>
          <p>Technological Institute of the Philippines — Manila</p>
          <span class="education-year">Graduated 2025</span>
        </div>
        <img :src="tipLogo" alt="Technological Institute of the Philippines logo" class="education-logo" />
      </div>
    </div>
  </section>
</template>

<script setup>
import tipLogo from '../assets/TIP.png';
</script>
