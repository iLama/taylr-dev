<script setup lang="ts">
interface Props {
  label?: string
  variant?: 'project' | 'work'
}

withDefaults(defineProps<Props>(), {
  variant: 'work',
  label: '',
})
</script>

<template>
  <span class="ui-tag" :class="`variant-${variant}`">
    <slot>{{ label }}</slot>
  </span>
</template>

<style lang="scss" scoped>
.ui-tag {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: default;

  /* --- THE FIX FOR BUMPINESS --- */
  /* Forces GPU acceleration and stabilizes text rendering during animation */
  transform: translateZ(0);
  backface-visibility: hidden;
  will-change:
    transform, box-shadow; /* Hints to the browser what will animate */

  /* Shared Base */
  border-radius: 4px;
  font-size: 0.75rem;

  /* --- VARIANT: PROJECT --- */
  &.variant-project {
    background: rgba(38, 46, 58, 0.25);
    border: 1px solid rgba(164, 177, 205, 0.15);
    color: rgba(255, 255, 255, 0.75);

    padding: 4px 10px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    font-family: inherit;

    /* Being specific about transitions is also smoother than 'all' */
    transition:
      background 0.3s cubic-bezier(0.4, 0, 0.2, 1),
      border-color 0.3s cubic-bezier(0.4, 0, 0.2, 1),
      color 0.3s cubic-bezier(0.4, 0, 0.2, 1),
      transform 0.3s cubic-bezier(0.4, 0, 0.2, 1),
      box-shadow 0.3s cubic-bezier(0.4, 0, 0.2, 1);

    @media (hover: hover) {
      &:hover {
        background: rgba(38, 46, 58, 0.6);
        border-color: rgba(255, 255, 255, 0.4);
        color: #ffffff;
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
      }
    }
  }

  /* --- VARIANT: WORK --- */
  &.variant-work {
    font-family: var(--font-mono, monospace);
    color: #cbd5e1;
    background: rgba(255, 255, 255, 0.05);
    padding: 0.2rem 0.6rem;
    border: 1px solid rgba(255, 255, 255, 0.05);
    transition: all 0.2s ease;

    @media (hover: hover) {
      &:hover {
        background: rgba(255, 255, 255, 0.1);
        color: #fff;
        border-color: rgba(255, 255, 255, 0.2);
      }
    }
  }
}
</style>
