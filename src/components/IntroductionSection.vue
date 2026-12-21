<template>
  <section id="home" class="hero-section">
    <div class="hero-grid section-shell">
      <div class="hero-copy">
        <p class="eyebrow"><span class="eyebrow-dot"></span> Software engineer · Web &amp; mobile</p>
        <h1>
          Building digital<br />
          experiences that<br />
          <span class="text-accent">feel effortless.</span>
        </h1>
        <p class="hero-description">
          Hi, I’m <strong>Anette Babatio</strong> — I build thoughtful, reliable applications
          with a focus on clean interfaces, accessibility, and the people using them.
        </p>

        <div class="hero-actions">
          <a class="button button-primary" href="#projects">
            Explore my work <span aria-hidden="true">↗</span>
          </a>
          <a class="button button-quiet" :href="resumeUrl" download="Anette_Babatio_Resume.pdf">
            Download CV <span aria-hidden="true">↓</span>
          </a>
        </div>

        <div class="hero-socials" aria-label="Contact and profiles">
          <a href="mailto:anette.e.babatio@gmail.com">anette.e.babatio@gmail.com</a>
          <a href="https://github.com/anttjrg" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          <a href="https://www.linkedin.com/in/anette-jorge-babatio-1830ba308/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
        </div>
      </div>

      <div class="hero-visual" v-reveal>
        <div class="hero-orbit orbit-one"></div>
        <div class="hero-orbit orbit-two"></div>
        <div class="hero-photo-wrap">
          <img :src="profilePhoto" alt="Anette Babatio, software engineer" class="hero-photo" />
        </div>
        <div class="hero-code-card">
          <div class="code-card-heading"><span></span><span></span><span></span><small>anette.js</small></div>
          <code><i>const</i> focus = [<br />&nbsp; “people”,<br />&nbsp; “good design”,<br />&nbsp; “clean code”<br />];</code>
          <span class="code-card-status"><span></span> Building with purpose</span>
        </div>
        <div class="floating-note"><span class="note-icon">✳</span><span>Curiosity<br />in every commit</span></div>
        <span class="hero-index">01 <span>—</span> 07</span>
      </div>
    </div>

    <div class="tech-ribbon section-shell" v-reveal>
      <span class="tech-label">TOOLS I WORK WITH</span>
      <div class="tech-list">
        <span>HTML5</span><span>CSS3</span><span>JavaScript</span><span>Vue.js</span>
        <span>React</span><span>Figma</span><span>Expo</span><span>SQL</span>
      </div>
      <a href="#skills" class="tech-more">And more <span aria-hidden="true">↓</span></a>
    </div>
  </section>
</template>

<script setup>
import profilePhoto from '../assets/AJ_profile2.png';
import resumeUrl from '../assets/Babatio_Resume.pdf?url';
</script>
