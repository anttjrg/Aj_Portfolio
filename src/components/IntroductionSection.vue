<template>
  <section id="home" class="hero-section">
    <div class="hero-grid section-shell">
      <div class="hero-copy">
        <p class="eyebrow"><span class="eyebrow-dot"></span> Software engineer · Web &amp; mobile</p>
        <h1>
          Building better<br />
          digital solutions.<br />
          <span class="text-accent">Designing with intention.</span>
        </h1>
        <p class="hero-description">
          Hi, I’m <strong>Anette Babatio</strong> — a developer who values simplicity, creativity, and 
          functionality. I enjoy building intuitive applications and meaningful digital solutions that make everyday interactions easier and more enjoyable. 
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
      <div class="tech-ribbon-label">
        <span class="tech-label">MY TOOLKIT</span>
        <span class="tech-ribbon-caption">Tools I work with</span>
      </div>
      <div
        class="tech-carousel"
        role="group"
        aria-label="Technology logos: HTML5, CSS3, JavaScript, Vue.js, React, Figma, MySQL, and GitHub"
      >
        <div class="tech-track" aria-hidden="true">
          <div v-for="copy in 2" :key="copy" class="tech-set">
            <div v-for="technology in technologies" :key="technology.name" class="tech-item">
              <img :src="technology.logo" :class="`tech-logo-${technology.slug}`" alt="" />
              <span>{{ technology.name }}</span>
            </div>
          </div>
        </div>
      </div>
      <a href="#skills" class="tech-more">See all skills <span aria-hidden="true">↗</span></a>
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
import mysqlLogo from '../assets/mysql.png';
import githubLogo from '../assets/github.png';
import profilePhoto from '../assets/AJ_profile2.png';
import resumeUrl from '../assets/Babatio_Resume.pdf?url';

const technologies = [
  { name: 'HTML5', slug: 'html', logo: htmlLogo },
  { name: 'CSS3', slug: 'css', logo: cssLogo },
  { name: 'JavaScript', slug: 'javascript', logo: javascriptLogo },
  { name: 'Vue.js', slug: 'vue', logo: vueLogo },
  { name: 'React', slug: 'react', logo: reactLogo },
  { name: 'Figma', slug: 'figma', logo: figmaLogo },
  { name: 'MySQL', slug: 'mysql', logo: mysqlLogo },
  { name: 'GitHub', slug: 'github', logo: githubLogo }
];
</script>
