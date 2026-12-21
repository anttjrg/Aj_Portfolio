<template>
  <section id="projects" class="section projects-section">
    <div class="section-shell">
      <div class="section-heading projects-heading" v-reveal>
        <p class="eyebrow"><span class="eyebrow-dot"></span> Selected work</p>
        <h2 class="section-title">A few things I’ve <span>helped build.</span></h2>
        <p class="section-subtitle">
          A selection of web, mobile, and connected-product work shaped around real needs.
        </p>
      </div>

      <div class="project-grid">
        <article
          v-for="(project, index) in projects"
          :key="project.title"
          class="project-card"
          :style="{ '--card-order': index }"
          v-reveal
        >
          <div class="project-image-wrap">
            <img :src="project.image" :alt="`${project.title} project preview`" class="project-image" />
            <span class="project-number">0{{ index + 1 }}</span>
            <span class="project-category">{{ project.category }}</span>
          </div>
          <div class="project-content">
            <h3>{{ project.title }}</h3>
            <p>{{ project.description }}</p>
            <div class="tag-list">
              <span v-for="technology in project.technologies" :key="technology">{{ technology }}</span>
            </div>
          </div>
        </article>
      </div>

      <a class="button button-outline projects-cta" href="https://github.com/anttjrg" target="_blank" rel="noopener noreferrer">
        More on GitHub <span aria-hidden="true">↗</span>
      </a>
    </div>
  </section>
</template>

<script setup>
import petbook from '../assets/petbook.jpg';
import quiz from '../assets/quiz.png';
import watering from '../assets/water.jpg';
import kaching from '../assets/Image10.png';
import worxsnap from '../assets/Worxsnap.jpg';
import kachingWeb from '../assets/KachingWeb.jpg';

const projects = [
  {
    title: 'Petbook',
    category: 'Web application',
    image: petbook,
    description: 'A social platform for pet lovers to share photos, create pet profiles, track health, and connect with other owners.',
    technologies: ['HTML', 'Tailwind CSS', 'Node.js']
  },
  {
    title: 'Mobile Quiz App',
    category: 'Mobile application',
    image: quiz,
    description: 'A quiz experience with multiple categories, personalized quizzes, and real-time leaderboards.',
    technologies: ['Flutter', 'Kotlin', 'Firebase']
  },
  {
    title: 'Plant Watering System',
    category: 'IoT system',
    image: watering,
    description: 'A connected watering system that monitors soil moisture and coordinates watering through a mobile app.',
    technologies: ['AWS IoT', 'Firebase', 'Arduino']
  },
  {
    title: 'KaChing POS',
    category: 'Mobile application',
    image: kaching,
    description: 'A point-of-sale application designed to help small businesses manage sales, stock, expenses, and employee attendance.',
    technologies: ['React Native', 'Expo', 'SQLite']
  },
  {
    title: 'WorxSnap HRIS',
    category: 'Mobile application',
    image: worxsnap,
    description: 'An HR platform concept for payroll, leave applications, attendance, and calendar-based meeting reminders.',
    technologies: ['React Native', 'Axios']
  },
  {
    title: 'KaChing Web',
    category: 'Web development',
    image: kachingWeb,
    description: 'A product website introducing KaChing’s features and helping businesses understand its tools.',
    technologies: ['HTML', 'Tailwind CSS', 'Next.js']
  }
];
</script>
