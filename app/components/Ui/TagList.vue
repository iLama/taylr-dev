<script setup lang="ts">
interface Props {
  items: string[]
  variant?: 'project' | 'work'
}

withDefaults(defineProps<Props>(), {
  variant: 'work',
})
</script>

<template>
  <ul class="tag-list" :class="`variant-${variant}`">
    <li v-for="item in items" :key="item">
      <ui-tag :label="item" :variant="variant" />
    </li>
  </ul>
</template>

<style lang="scss" scoped>
.tag-list {
  display: flex;
  flex-wrap: wrap;
  padding: 0;
  list-style: none;
  margin: 0;

  li {
    display: contents;
  }

  &.variant-project {
    gap: 6px;
  }

  &.variant-work {
    gap: 0.5rem;
  }
}
</style>
