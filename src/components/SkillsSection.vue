<template>
  <section id="skills" class="section skills-section">
    <div class="section-shell skills-layout">
      <div class="skills-intro" v-reveal>
        <p class="eyebrow"><span class="eyebrow-dot"></span> My toolkit</p>
        <h2 class="section-title">The right tools<br />for <span>the right work.</span></h2>
        <p class="section-subtitle">
          I enjoy learning new tools and choosing the ones that best support the people and
          products I’m building.
        </p>
        <a class="text-link" href="#projects">See them in my projects <span aria-hidden="true">↗</span></a>
      </div>

      <div class="skills-grid">
        <div v-for="(skill, index) in skills" :key="skill.name" class="skill-card" v-reveal>
          <span class="skill-number">0{{ index + 1 }}</span>
          <img v-if="skill.logo" :src="skill.logo" alt="" aria-hidden="true" class="skill-logo" />
          <span v-else class="skill-symbol" :class="`skill-${skill.tone}`" aria-hidden="true">{{ skill.symbol }}</span>
          <span class="skill-name">{{ skill.name }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import htmlLogo from '../assets/html.png';
import cssLogo from '../assets/css-3.png';
import javascriptLogo from '../assets/js.png';
import vueLogo from '../assets/vue.svg';
import reactLogo from '../assets/physics.png';
import figmaLogo from '../assets/figma.png';

const skills = [
  { name: 'HTML5', logo: htmlLogo },
  { name: 'CSS3', logo: cssLogo },
  { name: 'JavaScript', logo: javascriptLogo },
  { name: 'Vue.js', logo: vueLogo },
  { name: 'React', logo: reactLogo },
  { name: 'C#', symbol: 'C#', tone: 'purple' },
  { name: 'Expo', symbol: 'Ex', tone: 'light' },
  { name: 'Figma', logo: figmaLogo },
  { name: 'XML', symbol: '<>', tone: 'mint' }
];
</script>
