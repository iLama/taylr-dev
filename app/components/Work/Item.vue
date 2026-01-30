<script setup lang="ts">
interface WorkHistory {
  company: string
  role: string
  period: string
  description: string
  stack?: string[]
}

defineProps<{
  item: WorkHistory
}>()
</script>

<template>
  <article class="work-item">
    <div class="timeline-col">
      <div class="dot" />
      <div class="spine" />
    </div>

    <div class="content-col">
      <header class="work-header">
        <div class="job-info">
          <h3 class="role">{{ item.role }}</h3>
          <div class="company">{{ item.company }}</div>
        </div>

        <span class="period">{{ item.period }}</span>
      </header>

      <p class="description">{{ item.description }}</p>

      <ul v-if="item.stack" class="tech-pills">
        <li v-for="tech in item.stack" :key="tech">
          <ui-tag :label="tech" variant="work" />
        </li>
      </ul>
    </div>
  </article>
</template>

<style lang="scss" scoped>
.work-item {
  display: flex;
  gap: 1.5rem;
  position: relative;

  &:hover {
    .dot {
      background: #fff;
      box-shadow: 0 0 10px rgba(255, 255, 255, 0.5);
      border-color: #fff;
    }
    .spine {
      background: linear-gradient(
        to bottom,
        rgba(255, 255, 255, 0.3),
        transparent
      );
    }
    .role {
      color: #fff;
    }
  }

  &:first-child {
    .dot {
      background: #10b981;
      border-color: #10b981;
      box-shadow: 0 0 12px rgba(16, 185, 129, 0.4);
    }
    .role {
      color: #fff;
    }
  }
}

.timeline-col {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 0.4rem;
  flex-shrink: 0;
  width: 1rem;
}

.dot {
  width: 10px;
  height: 10px;
  background: #090808;
  border: 2px solid #4a5568;
  border-radius: 50%;
  transition: all 0.3s ease;
  z-index: 2;
  margin-bottom: -2px;
}

.spine {
  width: 2px;
  height: 100%;
  background: linear-gradient(to bottom, rgba(255, 255, 255, 0.1), transparent);
  transition: background 0.3s ease;
  border-radius: 2px;
}

.content-col {
  display: flex;
  flex-direction: column;
  width: 100%;
}

.work-header {
  display: flex;
  flex-direction: column;
  margin-bottom: 1rem;

  @media screen and (min-width: 1024px) {
    flex-direction: row;
    justify-content: space-between;
    align-items: flex-start;
    gap: 1rem;
  }
}

.job-info {
  display: flex;
  flex-direction: column;
}

.role {
  font-size: 1.25rem;
  font-weight: 700;
  color: #fff;
  margin: 0 0 0.25rem 0;
  line-height: 1.2;
  transition: color 0.3s ease;
}

.company {
  font-size: 1rem;
  color: #cbd5e1;
  font-weight: 400;
}

.period {
  font-family: var(--font-mono, monospace);
  font-size: 0.85rem;
  color: #94a3b8;
  white-space: nowrap;
  flex-shrink: 0;
  margin-top: 0.5rem;

  @media screen and (min-width: 1024px) {
    margin-top: 0.2rem;
    text-align: right;
  }
}

.description {
  font-size: 1rem;
  line-height: 1.6;
  color: #cbd5e1;
  margin: 0 0 1.5rem 0;
  max-width: 55ch;
}

.tech-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: auto;
  margin: auto 0 0 0;
  padding: 0;
  list-style: none;

  li {
    display: contents;
  }
}
</style>
