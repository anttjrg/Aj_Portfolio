<template>
  <footer id="contact" class="contact-section">
    <div class="section-shell">
      <div class="contact-card" v-reveal>
        <div class="contact-copy">
          <p class="eyebrow"><span class="eyebrow-dot"></span> Get in touch</p>
          <h2>Have something<br /><span>good in mind?</span></h2>
          <p>I’m always glad to connect about thoughtful products, collaboration, and new ideas.</p>
          <a class="button button-primary" href="mailto:anette.e.babatio@gmail.com">
            Say hello <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div class="contact-details">
          <a href="mailto:anette.e.babatio@gmail.com">
            <span class="contact-label">EMAIL</span>
            <span>anette.e.babatio@gmail.com</span>
            <span aria-hidden="true">↗</span>
          </a>
          <a href="tel:+639532992920">
            <span class="contact-label">PHONE</span>
            <span>+63 953 299 2920</span>
            <span aria-hidden="true">↗</span>
          </a>
          <a href="https://www.linkedin.com/in/anette-jorge-babatio-1830ba308/" target="_blank" rel="noopener noreferrer">
            <span class="contact-label">LINKEDIN</span>
            <span>Connect with me</span>
            <span aria-hidden="true">↗</span>
          </a>
          <a href="https://github.com/anttjrg" target="_blank" rel="noopener noreferrer">
            <span class="contact-label">GITHUB</span>
            <span>anttjrg</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <div class="footer-bottom">
        <a class="brand" href="#home"><span class="brand-mark">&lt;/&gt;</span><span>Anette<span class="brand-light">.dev</span></span></a>
        <span>© {{ year }} Anette Babatio. Built with care.</span>
        <a href="#home" class="back-to-top">Back to top ↑</a>
      </div>
    </div>
  </footer>
</template>

<script setup>
const year = new Date().getFullYear();
</script>
