<script setup>
defineProps({ links: { type: Array, required: true, default: () => [] } })
</script>

<template>
  <ul class="social-links">
    <li v-for="link in links" :key="link.name" class="link-item">
      <nuxt-link class="link" :href="link.url" target="_blank">
        <svg viewBox="0 0 24 24" class="social-icon" aria-hidden="true">
          <path fill="currentColor" :d="link.icon" />
        </svg>
        <span class="social-label">{{ link.name }}</span>
      </nuxt-link>
    </li>
  </ul>
</template>

<style scoped lang="scss">
.social-links {
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.5rem;

  /* Retaining the anchored 3.2rem margin */
  margin: 2rem 0 0 3.2rem;
  text-align: left;

  .link {
    display: inline-flex;
    align-items: center;
    gap: 1rem;
    font-weight: normal;
    font-size: 1.75rem;
    letter-spacing: -0.01em;
    line-height: 1.5;
    text-align: left;

    /* Applying the bio highlight color */
    color: #a4b1cd;
    text-decoration: none;

    .social-icon {
      width: 1.75rem;
      height: 1.75rem;
      flex-shrink: 0;
    }

    .social-label {
      position: relative;

      &::before {
        content: '';
        position: absolute;
        width: 100%;
        height: 2px;
        border-radius: 2px;
        background-color: #a4b1cd; /* Matching underline color */
        bottom: 0.12em;
        left: 0;
        transform-origin: right;
        transform: scaleX(0);
        transition: transform 0.3s ease-in-out;
      }
    }

    &:hover {
      /* Glow effect to make them pop against the deep primary bg */
      color: #ffffff;

      .social-label {
        &::before {
          background-color: #ffffff;
          transform-origin: left;
          transform: scaleX(1);
        }
      }
    }
  }
}
</style>
