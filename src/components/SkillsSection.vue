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
          <span class="skill-symbol" :class="`skill-${skill.tone}`" aria-hidden="true">{{ skill.symbol }}</span>
          <span class="skill-name">{{ skill.name }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const skills = [
  { name: 'HTML5', symbol: '5', tone: 'orange' },
  { name: 'CSS3', symbol: '3', tone: 'blue' },
  { name: 'JavaScript', symbol: 'JS', tone: 'yellow' },
  { name: 'Vue.js', symbol: 'V', tone: 'mint' },
  { name: 'React', symbol: '✳', tone: 'cyan' },
  { name: 'C#', symbol: '#', tone: 'purple' },
  { name: 'Expo', symbol: 'E', tone: 'light' },
  { name: 'Figma', symbol: 'F', tone: 'pink' },
  { name: 'XML', symbol: '<>', tone: 'mint' }
];
</script>
