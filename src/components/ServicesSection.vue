<template>
  <section id="services" class="section services-section">
    <div class="section-shell">
      <div class="section-heading" v-reveal>
        <p class="eyebrow"><span class="eyebrow-dot"></span> What I enjoy doing</p>
        <h2 class="section-title">Turning ideas into <span>useful products.</span></h2>
        <p class="section-subtitle">A mix of thoughtful design, reliable implementation, and care for the details.</p>
      </div>

      <div class="service-grid">
        <article v-for="(service, index) in services" :key="service.title" class="service-card" v-reveal>
          <span class="card-index">0{{ index + 1 }}</span>
          <span class="service-symbol" aria-hidden="true">{{ service.symbol }}</span>
          <h3>{{ service.title }}</h3>
          <p>{{ service.description }}</p>
          <span class="service-arrow" aria-hidden="true">↗</span>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
const services = [
  {
    symbol: '</>',
    title: 'Web development',
    description: 'Responsive, accessible interfaces built to make everyday tasks feel simple.'
  },
  {
    symbol: '▣',
    title: 'Mobile applications',
    description: 'Practical mobile experiences, from reusable UI to connected app workflows.'
  },
  {
    symbol: '✳',
    title: 'Quality & support',
    description: 'Careful QA, issue investigation, and steady improvements for dependable products.'
  }
];
</script>
