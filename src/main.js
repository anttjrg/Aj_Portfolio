import { createApp } from 'vue';
import './style.css';
import App from './App.vue';

const revealObserver = typeof IntersectionObserver === 'undefined'
  ? null
  : new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

const app = createApp(App);

app.directive('reveal', {
  mounted(element) {
    if (!revealObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      element.classList.add('is-visible');
      return;
    }

    element.classList.add('reveal');
    revealObserver.observe(element);
  },
  unmounted(element) {
    revealObserver?.unobserve(element);
  }
});

app.mount('#app');
