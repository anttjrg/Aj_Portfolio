<template>
  <div class="site-shell">
    <NavBar />
    <main>
      <IntroductionSection />

      <section id="about" class="section section-about">
        <div class="section-shell about-layout" v-reveal>
          <div class="about-copy">
            <div class="about-heading">
              <p class="eyebrow"><span class="eyebrow-dot"></span> A little about me</p>
              <h2 class="section-title">Engineering clarity.<br /><span>Creating impact.</span></h2>
            </div>
            <p>
              I’m Anette, a software engineer who enjoys turning complex needs into clear,
              dependable digital products. I care about accessible interfaces, responsive
              experiences, and the details that make software easier to use.
            </p>
            <p>
              Currently, I develop and maintain Investor Relations tools at Euroland IR, focusing on implementation, 
              interface refinement, quality assurance, and creating seamless experiences across devices.
            </p>
            <div class="about-facts">
              <div><strong>2025</strong><span>Computer Engineering graduate</span></div>
              <div><strong>Web + mobile</strong><span>What I love building</span></div>
              <div><strong>6</strong><span>Featured projects</span></div>
            </div>
          </div>
          <figure class="about-portrait">
            <div class="about-portrait-frame">
              <span class="portrait-orbit portrait-orbit-one" aria-hidden="true"></span>
              <span class="portrait-orbit portrait-orbit-two" aria-hidden="true"></span>
              <img :src="professionalPhoto" alt="Anette Babatio in professional attire" />
              <span class="portrait-pin" aria-hidden="true">AJ</span>
            </div>
            <figcaption>
              <strong>Anette Babatio</strong>
              <span>Software Engineer</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <EducationSection />
      <ServicesSection />
      <SkillsSection />
      <ExperienceSection />
      <ProjectSection />
      <Footer />
    </main>
    <BackTop />
  </div>
</template>

<script setup>
import NavBar from './components/NavBar.vue';
import professionalPhoto from './assets/1000031856-transparent.png';
import IntroductionSection from './components/IntroductionSection.vue';
import EducationSection from './components/EducationSection.vue';
import ServicesSection from './components/ServicesSection.vue';
import SkillsSection from './components/SkillsSection.vue';
import ExperienceSection from './components/ExperienceSection.vue';
import ProjectSection from './components/ProjectSection.vue';
import Footer from './components/Footer.vue';
import BackTop from './components/BackTop.vue';
</script>
