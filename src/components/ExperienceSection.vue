<template>
  <section id="experience" class="section experience-section">
    <div class="section-shell experience-layout">
      <div class="experience-heading" v-reveal>
        <p class="eyebrow"><span class="eyebrow-dot"></span> Experience</p>
        <h2 class="section-title">Growing through<br /><span>real-world work.</span></h2>
        <p class="section-subtitle">
          From building applications to supporting live products, each role has taught me to
          think carefully about the people on the other side of the screen.
        </p>
      </div>

      <div class="timeline">
        <article v-for="role in roles" :key="role.company + role.title" class="timeline-item" v-reveal>
          <span class="timeline-dot" aria-hidden="true"></span>
          <div class="timeline-meta"><span>{{ role.company }}</span><time>{{ role.date }}</time></div>
          <h3>{{ role.title }}</h3>
          <p>{{ role.description }}</p>
          <div class="tag-list">
            <span v-for="tag in role.tags" :key="tag">{{ tag }}</span>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
const roles = [
  {
    company: 'Euroland IR',
    title: 'Associate Software Engineer',
    date: 'Present',
    description: 'Build and maintain Investor Relations tools with a focus on performance, accessibility, responsive design, and user experience. Conduct QA reviews and collaborate with the team to maintain quality and development standards.',
    tags: ['Frontend development', 'Quality assurance', 'Accessibility']
  },
  {
    company: 'Euroland IR',
    title: 'Client Support Analyst · Help Desk',
    date: 'Nov 2025 — Aug 2026',
    description: 'Monitored live support tickets, investigated reported issues, and worked with users and internal teams to resolve incidents while minimizing disruption to production services.',
    tags: ['Technical support', 'Troubleshooting', 'Live systems']
  },
  {
    company: 'NinjaWorx Inc.',
    title: 'Website & Application Developer · Project-based',
    date: 'Feb — Oct 2025',
    description: 'Helped build website and mobile application features for sales, inventory, and HR workflows. Created reusable responsive components and collaborated across teams to integrate frontend and backend functionality.',
    tags: ['Web applications', 'Mobile applications', 'UI development']
  }
];
</script>
