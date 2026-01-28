<script setup>
defineProps({
  links: {
    type: Array,
    required: true,
    default: () => [],
    // Senior Touch: Validate that the data structure is correct
    validator: (items) => items.every(item => item.name && item.url && item.icon)
  }
})
</script>

<template>
  <ul class="social-links">
    <li v-for="link in links" :key="link.name" class="link-item">
      <NuxtLink
        class="link"
        :to="link.url"
        external
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg viewBox="0 0 24 24" class="social-icon" aria-hidden="true">
          <path fill="currentColor" :d="link.icon" />
        </svg>
        <span class="social-label">{{ link.name }}</span>
      </NuxtLink>
    </li>
  </ul>
</template>

<style scoped lang="scss">
.social-links {
  list-style: none;
  padding: 0;
  /* Reset margins so the Parent Component (index.vue) can position this freely */
  margin: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.5rem;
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

    /* Bio highlight color */
    color: #a4b1cd;
    text-decoration: none;
    transition: color 0.3s ease; /* Smooth color transition */

    .social-icon {
      width: 1.75rem;
      height: 1.75rem;
      flex-shrink: 0;
      /* Ensure icon takes color of parent */
      fill: currentColor;
    }

    .social-label {
      position: relative;

      &::before {
        content: '';
        position: absolute;
        width: 100%;
        height: 2px;
        border-radius: 2px;
        background-color: #a4b1cd;
        bottom: 0.12em;
        left: 0;
        transform-origin: right;
        transform: scaleX(0);
        transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      }
    }

    &:hover {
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
